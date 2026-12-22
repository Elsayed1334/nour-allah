package com.itqan.nourallah;

import android.content.Context;
import org.json.JSONObject;

import java.io.BufferedReader;
import java.io.InputStreamReader;
import java.net.HttpURLConnection;
import java.net.URL;
import java.text.SimpleDateFormat;
import java.util.Calendar;
import java.util.Locale;
import java.util.TimeZone;

/** جلب مواقيت الشهر من Aladhan (نفس مصدر الموقع: method=4 أم القرى) */
public class AdhanTimes {
    public static final String[] KEYS = {"fajr", "dhuhr", "asr", "maghrib", "isha"};
    private static final String[] API = {"Fajr", "Dhuhr", "Asr", "Maghrib", "Isha"};

    /** كاش الشهر كـ JSON نصي: {"2026-12":{"fajr":["05:12",...],...}} مبسط كسطور */
    public static String monthKey(Calendar c) {
        return new SimpleDateFormat("yyyy-MM", Locale.US).format(c.getTime());
    }

    /** يرجّع مصفوفة أوقات يوم معيّن [fajr,dhuhr,asr,maghrib,isha] أو null */
    public static String[] timesFor(Context ctx, Calendar day) {
        String key = monthKey(day);
        String cache = AdhanPrefs.monthCache(ctx, key);
        if (cache == null || cache.length() < 10) {
            cache = fetchMonth(ctx, day);
            if (cache == null) return null;
            AdhanPrefs.setMonthCache(ctx, key, cache);
        }
        int d = day.get(Calendar.DAY_OF_MONTH);
        // كل يوم سطر: "d|fajr|dhuhr|asr|maghrib|isha"
        String[] lines = cache.split("\n");
        for (String ln : lines) {
            String[] p = ln.split("\\|");
            if (p.length >= 6 && String.valueOf(d).equals(p[0].trim())) {
                return new String[]{p[1].trim(), p[2].trim(), p[3].trim(), p[4].trim(), p[5].trim()};
            }
        }
        return null;
    }

    private static String fetchMonth(Context ctx, Calendar day) {
        try {
            Calendar c = (Calendar) day.clone();
            c.set(Calendar.DAY_OF_MONTH, 1);
            String ym = new SimpleDateFormat("yyyy-MM", Locale.US).format(c.getTime());
            String base;
            double lat = AdhanPrefs.lat(ctx), lon = AdhanPrefs.lon(ctx);
            String city = AdhanPrefs.city(ctx);
            if (lat != 0 || lon != 0) {
                base = "https://api.aladhan.com/v1/calendar/" + ym
                        + "?latitude=" + lat + "&longitude=" + lon + "&method=4";
            } else if (city != null && city.length() > 0) {
                base = "https://api.aladhan.com/v1/calendarByCity/" + ym
                        + "?city=" + java.net.URLEncoder.encode(city, "UTF-8")
                        + "&country=" + java.net.URLEncoder.encode("Saudi Arabia", "UTF-8") + "&method=4";
            } else {
                return null;
            }
            HttpURLConnection con = (HttpURLConnection) new URL(base).openConnection();
            con.setConnectTimeout(12000);
            con.setReadTimeout(15000);
            con.setRequestProperty("User-Agent", "NourAllah/2.7.6");
            int code = con.getResponseCode();
            if (code != 200) return null;
            StringBuilder sb = new StringBuilder();
            BufferedReader br = new BufferedReader(new InputStreamReader(con.getInputStream(), "UTF-8"));
            String line;
            while ((line = br.readLine()) != null) sb.append(line);
            br.close();
            con.disconnect();
            JSONObject root = new JSONObject(sb.toString());
            org.json.JSONArray data = root.getJSONArray("data");
            StringBuilder out = new StringBuilder();
            for (int i = 0; i < data.length(); i++) {
                JSONObject d = data.getJSONObject(i);
                JSONObject timings = d.getJSONObject("timings");
                int dayNum = Integer.parseInt(d.getJSONObject("date").getJSONObject("gregorian").getString("day"));
                out.append(dayNum);
                for (String k : API) {
                    String v = timings.optString(k, "");
                    int sp = v.indexOf(' ');
                    if (sp > 0) v = v.substring(0, sp);
                    out.append('|').append(v);
                }
                out.append('\n');
            }
            return out.toString();
        } catch (Exception e) {
            return null;
        }
    }

    /** يحوّل "05:12" + يوم إلى وقت فعلي بالميلي ثانية */
    public static long toMillis(Calendar day, String hhmm) {
        try {
            String[] p = hhmm.split(":");
            Calendar c = (Calendar) day.clone();
            c.set(Calendar.HOUR_OF_DAY, Integer.parseInt(p[0].trim()));
            c.set(Calendar.MINUTE, Integer.parseInt(p[1].trim()));
            c.set(Calendar.SECOND, 0);
            c.set(Calendar.MILLISECOND, 0);
            return c.getTimeInMillis();
        } catch (Exception e) {
            return -1;
        }
    }

    public static Calendar today() {
        return Calendar.getInstance(TimeZone.getDefault(), Locale.US);
    }
}
