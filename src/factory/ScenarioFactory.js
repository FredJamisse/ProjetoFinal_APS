const ScenarioSequencia = require("../scenarios/ScenarioSequencia");
const ScenarioCondicional = require("../scenarios/ScenarioCondicional");
const ScenarioLoop = require("../scenarios/ScenarioLoop");
const ScenarioFuncoes = require("../scenarios/ScenarioFuncoes");

class ScenarioFactory {
  static create(activity) {
    if (!activity || typeof activity !== "object") {
      throw new Error("Activity inválida.");
    }

    if (!activity.type || typeof activity.type !== "string") {
      throw new Error("Activity sem tipo válido.");
    }

    switch (activity.type) {
      case "SEQUENCIA":
        return new ScenarioSequencia(activity);

      case "CONDICIONAL":
        return new ScenarioCondicional(activity);

      case "LOOP":
        return new ScenarioLoop(activity);

      case "FUNCOES":
        return new ScenarioFuncoes(activity);

      default:
        throw new Error(`Tipo de cenário desconhecido: ${activity.type}`);
    }
  }
}

module.exports = ScenarioFactory;
