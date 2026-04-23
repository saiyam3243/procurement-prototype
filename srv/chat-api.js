const cds = require("@sap/cds");
const { extractIntent } = require("./ai-handler");

module.exports = cds.service.impl(async function () {
  this.on("chat", async (req) => {
    const { message } = req.data;
    const { intent, data } = await extractIntent(message);

    const db = await cds.connect.to("db");

    if (intent === "create_pr") {
      const pr = await db.create("procurement.PurchaseRequisition").entries({
        ID: cds.utils.uuid(),
        title: data.title,
        vendor: data.vendor,
        amount: data.amount,
        urgency: data.urgency || "normal",
        status: "Draft",
        createdAt: new Date().toISOString(),
      });
      return { intent, message: `PR created: ${data.title}`, card: { type: "pr_draft", data: pr } };
    }

    return { intent: "general", message: "How can I help with procurement?" };
  });
});