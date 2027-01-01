package com.itqan.nourallah;

import android.Manifest;
import android.app.Activity;
import android.app.AlarmManager;
import android.content.ContentValues;
import android.content.Context;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.net.ConnectivityManager;
import android.net.NetworkInfo;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.Environment;
import android.os.PowerManager;
import android.provider.MediaStore;
import android.provider.Settings;
import android.view.KeyEvent;
import android.webkit.JavascriptInterface;
import android.webkit.PermissionRequest;
import android.webkit.GeolocationPermissions;
import android.webkit.WebChromeClient;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.Toast;

import org.json.JSONObject;

import java.io.File;
import java.io.FileOutputStream;
import java.io.OutputStream;

public class MainActivity extends Activity {
    private static final String REMOTE = "https://nour.itqan-ifrs.com/";
    private static final String LOCAL = "file:///android_asset/site/index.html";
    private WebView web;

    private boolean online() {
        try {
            ConnectivityManager cm = (ConnectivityManager) getSystemService(Context.CONNECTIVITY_SERVICE);
            NetworkInfo ni = cm.getActiveNetworkInfo();
            return ni != null && ni.isConnected();
        } catch (Exception e) { return false; }
    }

    @Override
    protected void onCreate(Bundle b) {
        super.onCreate(b);
        web = new WebView(this);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setDatabaseEnabled(true);
        s.setGeolocationEnabled(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setAllowFileAccess(true);
        s.setAllowContentAccess(true);
        s.setAllowFileAccessFromFileURLs(true);
        s.setAllowUniversalAccessFromFileURLs(true);
        s.setCacheMode(WebSettings.LOAD_DEFAULT);
        s.setMixedContentMode(WebSettings.MIXED_CONTENT_COMPATIBILITY_MODE);
        web.setWebViewClient(new WebViewClient() {
            @Override
            public void onPageFinished(WebView view, String url) {
                if (url != null && url.startsWith("file:")) {
                    view.evaluateJavascript(
                        "(function(){if(document.getElementById('nourUpd'))return;"
                      + "var b=document.createElement('button');b.id='nourUpd';"
                      + "b.textContent='\\u27F3';"
                      + "b.setAttribute('aria-label','\\u062A\\u062D\\u062F\\u064A\\u062B');"
                      + "b.style.cssText='position:fixed;top:calc(env(safe-area-inset-top,0px) + 8px);left:8px;z-index:9999;"
                      + "width:38px;height:38px;padding:0;line-height:38px;text-align:center;font:900 19px system-ui;"
                      + "background:linear-gradient(180deg,#efd9a0,#c9a227);color:#0a3527;border:1px solid rgba(120,90,20,.5);"
                      + "border-radius:50%;box-shadow:0 3px 10px rgba(0,0,0,.35)';"
                      + "b.onclick=function(){try{NourApp.refresh();}catch(e){}};"
                      + "document.body.appendChild(b);})()", null);
                }
            }
        });
        web.setWebChromeClient(new WebChromeClient() {
            @Override
            public void onGeolocationPermissionsShowPrompt(String origin, GeolocationPermissions.Callback cb) {
                cb.invoke(origin, true, false);
            }
            @Override
            public void onPermissionRequest(final PermissionRequest request) {
                request.grant(request.getResources());
            }
        });
        web.addJavascriptInterface(new Bridge(), "NourApp");
        setContentView(web);
        web.loadUrl(online() ? REMOTE : LOCAL);
        askRuntimePermissions();
    }

    /** إشعارات + تصريح المنبهات الدقيقة (أندرويد ١٢+) */
    private void askRuntimePermissions() {
        try {
            if (Build.VERSION.SDK_INT >= 33
                    && checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS) != PackageManager.PERMISSION_GRANTED) {
                requestPermissions(new String[]{Manifest.permission.POST_NOTIFICATIONS}, 11);
            }
            if (Build.VERSION.SDK_INT >= 31) {
                AlarmManager am = (AlarmManager) getSystemService(Context.ALARM_SERVICE);
                if (am != null && !am.canScheduleExactAlarms()) {
                    try {
                        Intent i = new Intent(Settings.ACTION_REQUEST_SCHEDULE_EXACT_ALARM,
                                Uri.parse("package:" + getPackageName()));
                        startActivity(i);
                    } catch (Exception ignored) { }
                }
            }
            if (Build.VERSION.SDK_INT >= 23) {
                PowerManager pm = (PowerManager) getSystemService(Context.POWER_SERVICE);
                if (pm != null && !pm.isIgnoringBatteryOptimizations(getPackageName())) {
                    try {
                        Intent i = new Intent(Settings.ACTION_IGNORE_BATTERY_OPTIMIZATION_SETTINGS);
                        startActivity(i);
                    } catch (Exception ignored) { }
                }
            }
        } catch (Exception ignored) { }
    }

    public class Bridge {
        @JavascriptInterface
        public void refresh() {
            runOnUiThread(new Runnable() {
                public void run() {
                    if (online()) {
                        web.clearCache(true);
                        web.loadUrl(REMOTE);
                        Toast.makeText(MainActivity.this, "جارٍ تحديث المحتوى…", Toast.LENGTH_SHORT).show();
                    } else {
                        Toast.makeText(MainActivity.this, "محتاج نت عشان يحدث", Toast.LENGTH_SHORT).show();
                    }
                }
            });
        }

        @JavascriptInterface
        public void offline() {
            runOnUiThread(new Runnable() {
                public void run() {
                    web.loadUrl(LOCAL);
                }
            });
        }

        /** إعدادات الأذان من الويب: {on,muezzin,prayers:{...},times:{...},city,lat,lon} */
        @JavascriptInterface
        public void setAdhanConfig(String json) {
            try {
                JSONObject o = new JSONObject(json);
                AdhanPrefs.setEnabled(MainActivity.this, o.optBoolean("on", false));
                String m = o.optString("muezzin", "mulla");
                if (m != null && m.length() > 0) AdhanPrefs.setMuezzin(MainActivity.this, m);
                JSONObject pr = o.optJSONObject("prayers");
                if (pr != null) {
                    for (String k : AdhanTimes.KEYS) {
                        AdhanPrefs.setPrayer(MainActivity.this, k, pr.optBoolean(k, false));
                    }
                }
                String city = o.optString("city", "");
                double lat = o.optDouble("lat", 0), lon = o.optDouble("lon", 0);
                if ((city != null && city.length() > 0) || lat != 0 || lon != 0) {
                    AdhanPrefs.setLocation(MainActivity.this, city, lat, lon);
                }
                final int n = AdhanScheduler.scheduleAll(MainActivity.this);
                runOnUiThread(new Runnable() {
                    public void run() {
                        Toast.makeText(MainActivity.this, "اتجدول " + n + " أذان جاي", Toast.LENGTH_SHORT).show();
                    }
                });
            } catch (Exception e) {
                /* تجاهل: لو الـJSON غلط مش نكسر التطبيق */
            }
        }

        @JavascriptInterface
        public boolean exactAlarmAllowed() {
            return AdhanScheduler.canExact(MainActivity.this);
        }

        @JavascriptInterface
        public void requestExactAlarm() {
            runOnUiThread(new Runnable() {
                public void run() {
                    try {
                        Intent i = new Intent(Settings.ACTION_REQUEST_SCHEDULE_EXACT_ALARM,
                                Uri.parse("package:" + getPackageName()));
                        startActivity(i);
                    } catch (Exception e) {
                        try {
                            startActivity(new Intent(Settings.ACTION_SETTINGS));
                        } catch (Exception ignored) { }
                    }
                }
            });
        }


        /** حفظ صورة (إمساكية/بطاقة) في معرض الصور. base64 = محتوى PNG بدون البادئة. بيرجع "ok" أو نص الخطأ. */
        @JavascriptInterface
        public String saveImage(final String base64, final String name) {
            try {
                final byte[] data = android.util.Base64.decode(base64, android.util.Base64.DEFAULT);
                final String fileName = (name == null || name.trim().length() == 0)
                        ? ("nour-allah-" + System.currentTimeMillis() + ".png") : name.trim();
                new Thread(new Runnable() {
                    public void run() {
                        try {
                            if (Build.VERSION.SDK_INT >= 29) {
                                ContentValues cv = new ContentValues();
                                cv.put(MediaStore.Images.Media.DISPLAY_NAME, fileName);
                                cv.put(MediaStore.Images.Media.MIME_TYPE, "image/png");
                                cv.put(MediaStore.Images.Media.RELATIVE_PATH, Environment.DIRECTORY_PICTURES + "/NourAllah");
                                Uri uri = getContentResolver().insert(MediaStore.Images.Media.EXTERNAL_CONTENT_URI, cv);
                                if (uri == null) throw new Exception("media store");
                                OutputStream os = getContentResolver().openOutputStream(uri);
                                os.write(data);
                                os.close();
                            } else {
                                File dir = new File(Environment.getExternalStoragePublicDirectory(Environment.DIRECTORY_PICTURES), "NourAllah");
                                if (!dir.exists() && !dir.mkdirs()) throw new Exception("mkdir");
                                File f = new File(dir, fileName);
                                FileOutputStream fo = new FileOutputStream(f);
                                fo.write(data);
                                fo.close();
                                android.media.MediaScannerConnection.scanFile(MainActivity.this,
                                        new String[]{f.getAbsolutePath()}, null, null);
                            }
                            toastOnUi("اتحفظت الصورة في معرض الصور — ألبوم NourAllah");
                        } catch (final Exception e) {
                            toastOnUi("مقدرناش نحفظ الصورة: " + e.getMessage());
                        }
                    }
                }).start();
                return "ok";
            } catch (Exception e) {
                return "err:" + e.getMessage();
            }
        }

        private void toastOnUi(final String msg) {
            runOnUiThread(new Runnable() {
                public void run() {
                    Toast.makeText(MainActivity.this, msg, Toast.LENGTH_LONG).show();
                }
            });
        }

        @JavascriptInterface
        public String adhanStatus() {
            return "on=" + AdhanPrefs.enabled(MainActivity.this)
                    + " exact=" + AdhanScheduler.canExact(MainActivity.this)
                    + " muezzin=" + AdhanPrefs.muezzin(MainActivity.this)
                    + " last=" + AdhanPrefs.lastSchedule(MainActivity.this);
        }
    }

    @Override
    public boolean onKeyDown(int code, KeyEvent e) {
        if (code == KeyEvent.KEYCODE_BACK && web != null && web.canGoBack()) {
            web.goBack();
            return true;
        }
        return super.onKeyDown(code, e);
    }
}
