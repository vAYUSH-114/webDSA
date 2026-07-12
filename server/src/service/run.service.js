import { cppRunner } from "../runner/cppRunner.js";

export async function runCodeService(lan, code, stdin) {

    switch (lan) {

        case "cpp":
            return await cppRunner(code, stdin);

        default:
            throw new Error("lan not supported");
    }

}