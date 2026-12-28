package expo.modules.timernotification

import android.app.AlarmManager
import android.app.NotificationChannel
import android.app.NotificationManager
import android.app.PendingIntent
import android.content.Context
import android.content.Intent
import android.net.Uri
import android.os.Build
import android.provider.Settings
import android.view.autofill.AutofillManager
import androidx.core.app.NotificationCompat
import androidx.core.app.NotificationManagerCompat
import expo.modules.kotlin.modules.Module
import expo.modules.kotlin.modules.ModuleDefinition

// Crono d'estudi a la barra de notificacions (Pau, 10/12/2026).
// El temps el compta Android (`setUsesChronometer`): no cal que el JS corri en segon pla.
// Els botons obren l'app amb un enllaç (opovers://focus?act=…) i la pantalla de focus
// fa l'acció; així la sessió es queda sempre en un sol lloc (SessionProvider).
class TimerNotificationModule : Module() {
  private val context: Context
    get() = appContext.reactContext ?: throw IllegalStateException("No React context")

  override fun definition() = ModuleDefinition {
    Name("TimerNotification")

    // baseMs: per al crono, l'instant (epoch ms) en què el comptador era a 0;
    // per al temporitzador (countDown), l'instant en què arribarà a 0.
    // labels = [botó pausa, botó atura, scheme de l'app]
    Function("show") { title: String, body: String, baseMs: Double, countDown: Boolean, running: Boolean,
                       labels: List<String> ->
      val ctx = context
      val pauseLabel = labels.getOrElse(0) { "Pausa" }
      val stopLabel = labels.getOrElse(1) { "Atura" }
      val scheme = labels.getOrElse(2) { "opovers" }
      ensureChannel(ctx)
      val builder = NotificationCompat.Builder(ctx, CHANNEL_ID)
        .setSmallIcon(smallIcon(ctx))
        .setContentTitle(title)
        .setContentText(body)
        .setOngoing(true)
        .setOnlyAlertOnce(true)
        .setSilent(true)
        .setCategory(NotificationCompat.CATEGORY_STOPWATCH)
        .setPriority(NotificationCompat.PRIORITY_LOW)
        .setVisibility(NotificationCompat.VISIBILITY_PUBLIC)
        .setContentIntent(link(ctx, "$scheme://focus", 0))
        .addAction(0, pauseLabel, link(ctx, "$scheme://focus?act=toggle", 1))
        .addAction(0, stopLabel, link(ctx, "$scheme://focus?act=stop", 2))
      if (running) {
        builder.setUsesChronometer(true)
          .setWhen(baseMs.toLong())
          .setShowWhen(true)
        if (countDown && Build.VERSION.SDK_INT >= Build.VERSION_CODES.N) builder.setChronometerCountDown(true)
        // El temporitzador s'acaba: la notificació marxa sola en arribar a 0
        if (countDown) {
          val left = baseMs.toLong() - System.currentTimeMillis()
          if (left > 0) builder.setTimeoutAfter(left)
        }
      } else {
        builder.setUsesChronometer(false).setShowWhen(false)
      }
      try {
        NotificationManagerCompat.from(ctx).notify(NOTIFICATION_ID, builder.build())
      } catch (e: SecurityException) {
        // Sense permís de notificacions: no es mostra res (l'app continua igual)
      }
    }

    Function("hide") {
      NotificationManagerCompat.from(context).cancel(NOTIFICATION_ID)
    }

    // ALARMES EXACTES (15/12/2026): sense aquest permís (Android 12+), els recordatoris
    // programats van «a hora aproximada» i Android els pot endarrerir HORES.
    Function("canExactAlarms") {
      if (Build.VERSION.SDK_INT < Build.VERSION_CODES.S) {
        true
      } else {
        (context.getSystemService(Context.ALARM_SERVICE) as AlarmManager).canScheduleExactAlarms()
      }
    }

    // Obre la pantalla del sistema «Alarmes i recordatoris» d'aquesta app
    Function("openExactAlarmSettings") {
      val ctx = context
      val pkg = Uri.parse("package:" + ctx.packageName)
      val action = if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) Settings.ACTION_REQUEST_SCHEDULE_EXACT_ALARM
                   else Settings.ACTION_APPLICATION_DETAILS_SETTINGS
      try {
        ctx.startActivity(Intent(action, pkg).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK))
      } catch (e: Exception) {
        ctx.startActivity(Intent(Settings.ACTION_APPLICATION_DETAILS_SETTINGS, pkg).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK))
      }
    }

    // 28/12/2026: diu a Android que el formulari d'entrada/registre s'ha enviat bé.
    // Amb React Native la pantalla no es tanca de debò i Android no ho detecta sol:
    // sense això no surt «Vols desar la contrasenya?» i la contrasenya suggerida es perd.
    // (No té res a veure amb el crono: aprofita aquest mòdul per no crear-ne un altre.)
    Function("commitAutofill") {
      if (Build.VERSION.SDK_INT < Build.VERSION_CODES.O) return@Function
      val act = appContext.currentActivity ?: return@Function
      act.runOnUiThread {
        try { act.getSystemService(AutofillManager::class.java)?.commit() } catch (_: Exception) { }
      }
    }
  }

  private fun ensureChannel(ctx: Context) {
    if (Build.VERSION.SDK_INT < Build.VERSION_CODES.O) return
    val nm = ctx.getSystemService(Context.NOTIFICATION_SERVICE) as NotificationManager
    if (nm.getNotificationChannel(CHANNEL_ID) != null) return
    val ch = NotificationChannel(CHANNEL_ID, "Sessió d'estudi", NotificationManager.IMPORTANCE_LOW)
    ch.description = "El cronòmetre de la sessió d'estudi mentre l'app no és a la pantalla"
    ch.setShowBadge(false)
    nm.createNotificationChannel(ch)
  }

  // La icona blanca que genera el plugin d'expo-notifications; si no hi és, la de l'app
  private fun smallIcon(ctx: Context): Int {
    val id = ctx.resources.getIdentifier("notification_icon", "drawable", ctx.packageName)
    return if (id != 0) id else ctx.applicationInfo.icon
  }

  private fun link(ctx: Context, url: String, code: Int): PendingIntent {
    val intent = Intent(Intent.ACTION_VIEW, Uri.parse(url)).apply {
      setPackage(ctx.packageName)
      addFlags(Intent.FLAG_ACTIVITY_SINGLE_TOP or Intent.FLAG_ACTIVITY_CLEAR_TOP)
    }
    return PendingIntent.getActivity(ctx, code, intent, PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE)
  }

  companion object {
    private const val CHANNEL_ID = "study-session"
    private const val NOTIFICATION_ID = 4711
  }
}
