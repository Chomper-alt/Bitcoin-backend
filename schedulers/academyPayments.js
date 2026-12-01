// schedulers/academyPayments.js
// Checks open Academy invoices against the blockchain every ACADEMY_CHECK_MINUTES (default 10).
import cron from "node-cron";
import { checkOpenInvoices } from "../services/academyPayments.js";
import { academySettings } from "../config/academyConfig.js";

const settings = academySettings();
let running = false;

if (!settings.enabled) {
  console.warn(`[AcademyPayments] Disabled: ${settings.configError}`);
} else {
  cron.schedule(`*/${settings.checkMinutes} * * * *`, async () => {
    if (running) return;
    running = true;
    try {
      const result = await checkOpenInvoices();
      if (result.checked) {
        console.log(`[AcademyPayments] Checked ${result.checked} invoice(s): ${result.paid} paid, ${result.errors} error(s).`);
      }
    } catch (err) {
      console.error("[AcademyPayments] Check failed:", err.message);
    } finally {
      running = false;
    }
  });
  console.log(`[AcademyPayments] Watching ${settings.chain} every ${settings.checkMinutes} min.`);
}
