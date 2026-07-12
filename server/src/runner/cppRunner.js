import fs from "fs/promises";
import path from "path";
import { spawn } from "child_process";
import { v4 as uuid } from "uuid";

export async function cppRunner(code, stdin = "") {

    const jobId = uuid();
    const containerName = `job-${jobId}`;

    const tempDir = path.resolve("temp", jobId);

    await fs.mkdir(tempDir, { recursive: true });

    await fs.writeFile(
        path.join(tempDir, "main.cpp"),
        code
    );

    await fs.writeFile(
        path.join(tempDir, "input.txt"),
        stdin
    );

    return new Promise((resolve, reject) => {

        const docker = spawn("docker", [
            "run",

            "--name",
            containerName,

            "--rm",

            "--memory=256m",

            "--cpus=1",

            "--network=none",

            "--pids-limit=64",

            "-v",
            `${tempDir}:/app`,

            "online-judge"
        ]);

        let stdout = "";
        let stderr = "";
        let timedOut = false;

        // Kill container after 2 seconds
        const timeout = setTimeout(() => {

            timedOut = true;

            spawn("docker", [
                "kill",
                containerName
            ]);

        }, 2000);

        docker.stdout.on("data", (data) => {
            stdout += data.toString();
        });

        docker.stderr.on("data", (data) => {
            stderr += data.toString();
        });

        docker.on("close", async (exitCode) => {

            clearTimeout(timeout);

            await fs.rm(tempDir, {
                recursive: true,
                force: true,
            });

            if (timedOut) {

                return resolve({
                    status: "TLE",
                    stdout: "",
                    stderr: "Time Limit Exceeded",
                    exitCode: null,
                });

            }

            resolve({
                status: "OK",
                stdout,
                stderr,
                exitCode,
            });

        });

        docker.on("error", async (error) => {

            clearTimeout(timeout);

            await fs.rm(tempDir, {
                recursive: true,
                force: true,
            });

            reject(error);

        });

    });

}