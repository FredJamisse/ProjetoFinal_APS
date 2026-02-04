const Executor = require("../engine/Executor");
const ActivityRepo = require("../repositories/ActivityRepository");
const AnalyticsRepo = require("../repositories/AnalyticsRepository");
const ScenarioFactory = require("../factory/ScenarioFactory");

const {
  validateActivity,
  validateCode,
  normalizeCode
} = require("../utils/InputValidator");

const activityRepo = new ActivityRepo();
const analyticsRepo = new AnalyticsRepo();

class ActivityController {

  static async getConfig(req, res) {
    res.json({
      message: "Configuração do Activity Provider",
      availableActivities: ["L1", "L2", "L3"]
    });
  }

  static async saveConfig(req, res) {
    try {
      const activity = req.body;

      // ✅ Validação explícita (refatorização)
      validateActivity(activity);

      if (!activity.id) {
        return res.status(400).json({ error: "id é obrigatório" });
      }

      await activityRepo.create(activity);
      return res.json({ status: "ok" });

    } catch (err) {
      console.error("Erro em saveConfig:", err.message);
      return res.status(400).json({ error: err.message });
    }
  }

  static async getParams(req, res) {
    try {
      const { activityID } = req.query;

      if (!activityID) {
        return res.status(400).json({ error: "activityID é obrigatório" });
      }

      const activity = await activityRepo.findById(activityID);

      if (!activity) {
        return res.status(404).json({ error: "Atividade não encontrada" });
      }

      return res.json(activity);

    } catch (err) {
      console.error("Erro em getParams:", err);
      return res.status(500).json({ error: err.message });
    }
  }

  static async deploy(req, res) {
    try {
      const { activityID } = req.query;

      if (!activityID) {
        return res.status(400).send("activityID é obrigatório");
      }

      const activity = await activityRepo.findById(activityID);

      if (!activity) {
        return res.status(404).send("Atividade não encontrada");
      }

      res.send(`
        <h1>${activity.title}</h1>
        <p>${activity.description}</p>
        <p><em>Interface da atividade (simulada)</em></p>
      `);

    } catch (err) {
      res.status(500).send(err.message);
    }
  }

  static async saveAnalytics(req, res) {
    try {
      const data = req.body;

      if (!data.activity_id || !data.student_id) {
        return res.status(400).json({ error: "activity_id e student_id são obrigatórios" });
      }

      await analyticsRepo.save(data);
      res.json({ status: "ok" });

    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  }

  static async getAnalytics(req, res) {
    try {
      const { activityID } = req.query;

      if (!activityID) {
        return res.status(400).json({ error: "activityID é obrigatório" });
      }

      const data = await analyticsRepo.findByActivity(activityID);
      res.json(data);

    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }

  // 🔴 AQUI estava o antipadrão
  static async execute(req, res) {
    try {
      const { activity, code } = req.body;

      // ✅ Refatorização: validação antecipada
      validateActivity(activity);
      validateCode(code);

      const normalizedCode = normalizeCode(code);

      const scenario = ScenarioFactory.create(activity);
      const executor = new Executor(scenario);

      const result = executor.execute(normalizedCode);

      res.json({
        success: result.success,
        steps: result.steps,
        errors: result.errors
      });

    } catch (err) {
      res.status(400).json({
        status: "error",
        message: err.message
      });
    }
  }
}

module.exports = ActivityController;
