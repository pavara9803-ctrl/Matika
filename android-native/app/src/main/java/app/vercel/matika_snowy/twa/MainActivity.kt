package app.vercel.matika_snowy.twa

import android.annotation.SuppressLint
import android.content.ActivityNotFoundException
import android.content.Intent
import android.graphics.Bitmap
import android.graphics.Color
import android.graphics.Rect
import android.net.Uri
import android.os.Build
import android.os.Bundle
import android.os.Handler
import android.os.Looper
import android.view.PixelCopy
import android.view.View
import android.view.ViewGroup
import android.webkit.JavascriptInterface
import android.webkit.WebResourceRequest
import android.webkit.WebResourceResponse
import android.webkit.WebSettings
import android.webkit.WebView
import android.webkit.WebViewClient
import android.widget.FrameLayout
import android.widget.ImageView
import androidx.activity.ComponentActivity
import androidx.activity.OnBackPressedCallback
import androidx.activity.SystemBarStyle
import androidx.activity.enableEdgeToEdge
import androidx.core.view.ViewCompat
import androidx.core.view.WindowInsetsCompat
import androidx.core.view.drawToBitmap
import androidx.webkit.WebViewAssetLoader
import com.google.android.play.core.appupdate.AppUpdateManager
import com.google.android.play.core.appupdate.AppUpdateManagerFactory
import com.google.android.play.core.appupdate.AppUpdateOptions
import com.google.android.play.core.install.InstallStateUpdatedListener
import com.google.android.play.core.install.model.AppUpdateType
import com.google.android.play.core.install.model.InstallStatus
import com.google.android.play.core.install.model.UpdateAvailability
import com.google.android.play.core.review.ReviewManager
import com.google.android.play.core.review.ReviewManagerFactory

class MainActivity : ComponentActivity() {

    private lateinit var webView: WebView

    // ---- පිටු මාරුව: සාමාන්‍ය Android ඇප් එකක් මෙන් ----
    // සබැඳියක් එබූ විට පැරණි තිරයේ රූපයක් (cover) WebView මත තබා, නව පිටුව සම්පූර්ණයෙන්
    // සැකසී (i18n-boot.js → MatikaNative.pageReady()) ඇඳීමට සූදානම් වූ පසු එය මෘදුව ඉවත් කරයි.
    // එවිට හිස් තිරයක්, කෑලි කෑලි ඇඳීමක් හෝ "load වන" පෙනුමක් නොපෙනේ.
    private lateinit var cover: ImageView
    private var coverBmp: Bitmap? = null
    private var coverSeq = 0L
    private var navPending = false
    private val ui = Handler(Looper.getMainLooper())
    private val coverTimeout = Runnable { hideCover() }

    // ---- Play Store in-app update ("නව අනුවාදයක් ඇත" දැනුම්දීම) ----
    private lateinit var appUpdateManager: AppUpdateManager

    // ---- Play Store in-app review (තරු දීමේ ඉල්ලීම) ----
    private lateinit var reviewManager: ReviewManager

    /** none | available | downloading | ready */
    @Volatile
    private var updateState = "none"

    private val installListener = InstallStateUpdatedListener { state ->
        when (state.installStatus()) {
            InstallStatus.PENDING, InstallStatus.DOWNLOADING -> setUpdateState("downloading")
            InstallStatus.DOWNLOADED -> setUpdateState("ready")
            InstallStatus.INSTALLED -> setUpdateState("none")
            InstallStatus.FAILED, InstallStatus.CANCELED -> setUpdateState("available")
            else -> {}
        }
    }

    /** JavaScript (assets පිටු) වෙතින් ඇමතිය හැකි bridge: window.MatikaNative */
    inner class NativeBridge {
        @JavascriptInterface
        fun updateState(): String = updateState

        @JavascriptInterface
        fun getTextZoom(): Int = savedTextZoom()

        @JavascriptInterface
        fun setTextZoom(percent: Int) {
            val p = percent.coerceIn(70, 200)
            getSharedPreferences("matika", MODE_PRIVATE).edit().putInt("textZoom", p).apply()
            runOnUiThread { if (::webView.isInitialized) webView.settings.textZoom = p }
        }

        @JavascriptInterface
        fun startUpdate() {
            runOnUiThread { startOrCompleteUpdate() }
        }

        /** Play Store හි තරු දීමේ කවුළුව ඉල්ලයි (පෙන්වනවා ද යන්න Play තීරණය කරයි) */
        @JavascriptInterface
        fun requestReview() {
            runOnUiThread { launchReview() }
        }

        /** Play Store හි ඇප් එකේ පිටුව විවෘත කරයි ("තරු යොදන්න") */
        @JavascriptInterface
        fun openPlayStore() {
            runOnUiThread { openPlaylisting() }
        }

        /** නව පිටුව සම්පූර්ණයෙන් සැකසී පෙන්වීමට සූදානම් (i18n-boot.js) */
        @JavascriptInterface
        fun pageReady() {
            runOnUiThread { hideCover() }
        }

        /** Android බෙදාගැනීමේ පුවරුව (share sheet) විවෘත කරයි */
        @JavascriptInterface
        fun shareApp(text: String?) {
            runOnUiThread { shareText(text ?: "") }
        }
    }

    /** සුරකින ලද අකුරු ප්‍රමාණය; පෙරනිමිය: දුරකථන 90%, ටැබ්ලට් 100% */
    private fun savedTextZoom(): Int {
        val def = if (resources.configuration.smallestScreenWidthDp < 600) 90 else 100
        return getSharedPreferences("matika", MODE_PRIVATE).getInt("textZoom", def)
    }

    @SuppressLint("SetJavaScriptEnabled")
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        // තද පසුබිමක් මත වේලාව/බැටරිය ආදිය සුදු පැහැයෙන් පෙනෙන ලෙස
        enableEdgeToEdge(
            statusBarStyle = SystemBarStyle.dark(Color.TRANSPARENT),
            navigationBarStyle = SystemBarStyle.dark(Color.TRANSPARENT)
        )

        appUpdateManager = AppUpdateManagerFactory.create(this)
        reviewManager = ReviewManagerFactory.create(this)

        // app/src/main/assets/* ගොනු https://appassets.androidplatform.net/* ලෙස සේවය කරයි
        val assetLoader = WebViewAssetLoader.Builder()
            .addPathHandler("/", WebViewAssetLoader.AssetsPathHandler(this))
            .build()

        webView = WebView(this).apply {
            setBackgroundColor(Color.parseColor("#FFFBEE"))
            settings.apply {
                javaScriptEnabled = true
                domStorageEnabled = true
                allowFileAccess = false
                allowContentAccess = false
                cacheMode = WebSettings.LOAD_DEFAULT
                textZoom = savedTextZoom()
                // ඇඟිලි දෙකෙන් විශාල කිරීම (රුක් සටහන්, වගු); +/- බොත්තම් නොපෙන්වයි
                setSupportZoom(true)
                builtInZoomControls = true
                displayZoomControls = false
            }
            addJavascriptInterface(NativeBridge(), "MatikaNative")
            webViewClient = object : WebViewClient() {
                override fun shouldInterceptRequest(
                    view: WebView, request: WebResourceRequest
                ): WebResourceResponse? = assetLoader.shouldInterceptRequest(request.url)

                override fun shouldOverrideUrlLoading(
                    view: WebView, request: WebResourceRequest
                ): Boolean {
                    val url = request.url
                    if (url.host == WebViewAssetLoader.DEFAULT_DOMAIN) {
                        if (!request.isForMainFrame || request.isRedirect) return false
                        val target = url.toString()
                        val cur = view.url
                        // එම පිටුවේම #කොටසකට යාම — පිටුව නැවත පූරණය නොවේ
                        if (cur != null && stripFragment(cur) == stripFragment(target) && url.fragment != null) return false
                        if (navPending) return true
                        navPending = true
                        captureThen { navPending = false; view.loadUrl(target) }
                        return true
                    }
                    // බාහිර සබැඳි: intent:// / market:// ද නිවැරදිව හසුරුවයි
                    // (පෙර: intent:// URI එකක් ACTION_VIEW ලෙස යැවීමෙන් කිසිවක් සිදු නොවී
                    //  "තරු යොදන්න" බොත්තම ක්‍රියා විරහිත වී තිබුණි)
                    openExternal(url)
                    return true
                }

                override fun onReceivedError(
                    view: WebView, request: WebResourceRequest, error: android.webkit.WebResourceError
                ) {
                    super.onReceivedError(view, request, error)
                    if (request.isForMainFrame) hideCover()
                }

                override fun onPageFinished(view: WebView, url: String?) {
                    super.onPageFinished(view, url)
                    hideCover()         // pageReady() නොලැබුණු පිටු සඳහා (ආරක්ෂිත විකල්පය)
                    pushUpdateState()   // සෑම පිටුවකම යාවත්කාලීන දැනුම්දීම පෙන්වීමට
                }
            }
        }

        // WebView එක padding නොසලකන නිසා, එය FrameLayout එකක් තුළ දමා
        // එම FrameLayout එකට status bar / navigation bar / keyboard ඉඩ (padding) දෙයි.
        cover = ImageView(this).apply {
            scaleType = ImageView.ScaleType.FIT_XY
            visibility = View.GONE
            importantForAccessibility = View.IMPORTANT_FOR_ACCESSIBILITY_NO
        }
        val container = FrameLayout(this).apply {
            setBackgroundColor(Color.parseColor("#3F0A0C"))
            addView(
                webView,
                FrameLayout.LayoutParams(
                    ViewGroup.LayoutParams.MATCH_PARENT,
                    ViewGroup.LayoutParams.MATCH_PARENT
                )
            )
            addView(
                cover,
                FrameLayout.LayoutParams(
                    ViewGroup.LayoutParams.MATCH_PARENT,
                    ViewGroup.LayoutParams.MATCH_PARENT
                )
            )
        }
        ViewCompat.setOnApplyWindowInsetsListener(container) { v, insets ->
            val bars = insets.getInsets(
                WindowInsetsCompat.Type.systemBars() or
                    WindowInsetsCompat.Type.displayCutout() or
                    WindowInsetsCompat.Type.ime()
            )
            v.setPadding(bars.left, bars.top, bars.right, bars.bottom)
            WindowInsetsCompat.CONSUMED
        }
        setContentView(container)

        onBackPressedDispatcher.addCallback(this, object : OnBackPressedCallback(true) {
            override fun handleOnBackPressed() {
                if (!webView.canGoBack()) { finish(); return }
                // වෙනත් පිටුවකට ආපසු යන විට පමණක් cover (එම පිටුවේ overlay/view වසන විට නොවේ)
                val list = webView.copyBackForwardList()
                val prev = list.getItemAtIndex(list.currentIndex - 1)?.url
                val cur = webView.url
                if (prev != null && cur != null && stripFragment(prev) != stripFragment(cur)) {
                    if (navPending) return
                    navPending = true
                    captureThen { navPending = false; webView.goBack() }
                } else webView.goBack()
            }
        })

        if (savedInstanceState == null) {
            webView.loadUrl("https://${WebViewAssetLoader.DEFAULT_DOMAIN}/index.html")
        } else {
            webView.restoreState(savedInstanceState)
        }
    }

    override fun onResume() {
        super.onResume()
        appUpdateManager.registerListener(installListener)
        checkForUpdate()
    }

    override fun onPause() {
        appUpdateManager.unregisterListener(installListener)
        super.onPause()
    }

    override fun onSaveInstanceState(outState: Bundle) {
        super.onSaveInstanceState(outState)
        webView.saveState(outState)
    }

    // ------------------------------------------------------------------
    // පිටු මාරුවේ cover (පැරණි තිරයේ රූපය)
    // ------------------------------------------------------------------
    private fun stripFragment(u: String): String {
        val i = u.indexOf('#')
        return if (i >= 0) u.substring(0, i) else u
    }

    /** දැන් පෙනෙන තිරයේ රූපය ගෙන cover ලෙස පෙන්වා, ඉන්පසු action (නව පිටුවට යාම) ධාවනය කරයි */
    private fun captureThen(action: () -> Unit) {
        val w = webView.width
        val h = webView.height
        if (w <= 0 || h <= 0) { action(); return }
        val bmp = coverBmp?.takeIf { it.width == w && it.height == h && !it.isRecycled && cover.visibility != View.VISIBLE }
            ?: try { Bitmap.createBitmap(w, h, Bitmap.Config.ARGB_8888) } catch (e: Throwable) { null }
        if (bmp == null) { action(); return }
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            try {
                val loc = IntArray(2)
                webView.getLocationInWindow(loc)
                PixelCopy.request(
                    window, Rect(loc[0], loc[1], loc[0] + w, loc[1] + h), bmp,
                    { result ->
                        if (result == PixelCopy.SUCCESS) showCover(bmp)
                        action()
                    },
                    ui
                )
                return
            } catch (e: Throwable) { /* පහත විකල්පය */ }
        }
        try { showCover(webView.drawToBitmap()) } catch (e: Throwable) { /* cover නැතිව */ }
        action()
    }

    private fun showCover(bmp: Bitmap) {
        coverBmp = bmp
        coverSeq++
        cover.animate().cancel()
        cover.setImageBitmap(bmp)
        cover.alpha = 1f
        cover.visibility = View.VISIBLE
        ui.removeCallbacks(coverTimeout)
        ui.postDelayed(coverTimeout, 2500)   // කුමක් වුවද තත්පර 2.5කින් ඉවත් කරයි
    }

    /** නව පිටුව WebView තුළ ඇඳීමට සූදානම් වූ පසු cover එක මෘදුව (120ms) ඉවත් කරයි */
    private fun hideCover() {
        if (!::cover.isInitialized || cover.visibility != View.VISIBLE) return
        ui.removeCallbacks(coverTimeout)
        val seq = coverSeq
        val fade = Runnable {
            if (seq != coverSeq) return@Runnable
            cover.animate().alpha(0f).setDuration(120).withEndAction {
                if (seq == coverSeq) {
                    cover.visibility = View.GONE
                    cover.setImageDrawable(null)
                }
            }.start()
        }
        try {
            webView.postVisualStateCallback(seq, object : WebView.VisualStateCallback() {
                override fun onComplete(requestId: Long) { fade.run() }
            })
        } catch (e: Throwable) {
            fade.run()
        }
    }

    override fun onDestroy() {
        ui.removeCallbacksAndMessages(null)
        webView.destroy()
        super.onDestroy()
    }

    // ------------------------------------------------------------------
    // Play Store යාවත්කාලීන පරීක්ෂාව (Play Store හරහා install කළ අනුවාදයකදී පමණක් ක්‍රියා කරයි)
    // ------------------------------------------------------------------
    private fun checkForUpdate() {
        appUpdateManager.appUpdateInfo
            .addOnSuccessListener { info ->
                when {
                    info.installStatus() == InstallStatus.DOWNLOADED -> setUpdateState("ready")
                    info.installStatus() == InstallStatus.DOWNLOADING -> setUpdateState("downloading")
                    info.updateAvailability() == UpdateAvailability.UPDATE_AVAILABLE &&
                        info.isUpdateTypeAllowed(AppUpdateType.FLEXIBLE) -> setUpdateState("available")
                    else -> setUpdateState("none")
                }
            }
            .addOnFailureListener { /* Play Store නැති / sideload කළ අනුවාද — නිශ්ශබ්දව නවතින්න */ }
    }

    private fun startOrCompleteUpdate() {
        if (updateState == "ready") {
            appUpdateManager.completeUpdate()   // බාගත කළ අනුවාදය install කර ඇප් එක නැවත ආරම්භ කරයි
            return
        }
        appUpdateManager.appUpdateInfo.addOnSuccessListener { info ->
            if (info.updateAvailability() == UpdateAvailability.UPDATE_AVAILABLE &&
                info.isUpdateTypeAllowed(AppUpdateType.FLEXIBLE)
            ) {
                // පරිශීලකයා පිළිගත්/ප්‍රතික්ෂේප කළ ප්‍රතිඵලය install listener හරහා state යාවත්කාලීන කරයි
                appUpdateManager.startUpdateFlowForResult(
                    info,
                    this,
                    AppUpdateOptions.newBuilder(AppUpdateType.FLEXIBLE).build(),
                    UPDATE_REQUEST_CODE
                )
            }
        }
    }

    // ------------------------------------------------------------------
    // Play Store තරු දීමේ කවුළුව (Play Store හරහා install කළ අනුවාදයකදී පමණක්;
    // පෙන්වීම Play විසින් තීරණය කරයි — quota ඉක්මවූ විට කිසිවක් නොපෙනේ)
    // ------------------------------------------------------------------
    private fun launchReview() {
        try {
            reviewManager.requestReviewFlow().addOnCompleteListener { task ->
                if (!task.isSuccessful) return@addOnCompleteListener
                try {
                    reviewManager.launchReviewFlow(this, task.result)
                } catch (e: Exception) { /* නිශ්ශබ්දව නවතී */ }
            }
        } catch (e: Exception) { /* Play Store නැති / sideload කළ අනුවාද */ }
    }

    // ------------------------------------------------------------------
    // බාහිර සබැඳි / Play Store / බෙදාගැනීම
    // ------------------------------------------------------------------

    /** http, mailto, tel, intent://, market:// ආදී සෑම බාහිර සබැඳියක්ම ආරක්ෂිතව විවෘත කරයි */
    private fun openExternal(url: Uri) {
        val raw = url.toString()
        try {
            if (url.scheme == "intent") {
                val intent = Intent.parseUri(raw, Intent.URI_INTENT_SCHEME)
                try {
                    startActivity(intent)
                } catch (e: ActivityNotFoundException) {
                    val fallback = intent.getStringExtra("browser_fallback_url")
                    if (!fallback.isNullOrEmpty()) {
                        startActivity(Intent(Intent.ACTION_VIEW, Uri.parse(fallback)))
                    }
                }
                return
            }
            startActivity(Intent(Intent.ACTION_VIEW, url))
        } catch (e: Exception) {
            // හසුරුවන ඇප් එකක් නැත — ඇප් එක crash නොවිය යුතුයි
        }
    }

    /** Play Store ඇප් එකේ මෙම ඇප් එකේ පිටුව (නැත්නම් වෙබ් පිටුව) */
    private fun openPlaylisting() {
        val pkg = packageName
        try {
            startActivity(
                Intent(Intent.ACTION_VIEW, Uri.parse("market://details?id=$pkg")).apply {
                    setPackage("com.android.vending")
                    addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
                }
            )
        } catch (e: Exception) {
            try {
                startActivity(
                    Intent(
                        Intent.ACTION_VIEW,
                        Uri.parse("https://play.google.com/store/apps/details?id=$pkg")
                    )
                )
            } catch (e2: Exception) { /* නිශ්ශබ්දව නවතී */ }
        }
    }

    /** Android share sheet */
    private fun shareText(text: String) {
        if (text.isBlank()) return
        // ඇප් අයිකනය (assets/icons/share-icon.jpg) පණිවිඩය සමග රූපයක් ලෙස යවයි; අසාර්ථක නම් පාඨය පමණක්
        val iconUri: Uri? = try {
            val dir = java.io.File(cacheDir, "share").apply { mkdirs() }
            val out = java.io.File(dir, "matika.jpg")
            assets.open("icons/share-icon.jpg").use { inp -> out.outputStream().use { inp.copyTo(it) } }
            androidx.core.content.FileProvider.getUriForFile(this, "$packageName.fileprovider", out)
        } catch (e: Exception) { null }
        try {
            val send = Intent(Intent.ACTION_SEND).apply {
                putExtra(Intent.EXTRA_TEXT, text)
                if (iconUri != null) {
                    type = "image/jpeg"
                    putExtra(Intent.EXTRA_STREAM, iconUri)
                    clipData = android.content.ClipData.newRawUri(null, iconUri)
                    addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION)
                } else {
                    type = "text/plain"
                }
            }
            startActivity(Intent.createChooser(send, null))
        } catch (e: Exception) { /* නිශ්ශබ්දව නවතී */ }
    }

    companion object {
        private const val UPDATE_REQUEST_CODE = 7001
    }

    private fun setUpdateState(s: String) {
        updateState = s
        pushUpdateState()
    }

    private fun pushUpdateState() {
        runOnUiThread {
            if (::webView.isInitialized) {
                webView.evaluateJavascript(
                    "window.MX_NATIVE_UPDATE&&window.MX_NATIVE_UPDATE.set('$updateState')", null
                )
            }
        }
    }
}
