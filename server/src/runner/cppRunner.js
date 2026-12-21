import fs from "fs/promises";
import path from "path";
import { spawn } from "child_process";
import { v4 as uuid } from "uuid";

const COMPILE_TIMEOUT_MS = 10000;
const RUN_TIMEOUT_MS = 2000;

function runProcess(command, args, { cwd, stdin, timeoutMs }) {
    return new Promise((resolve, reject) => {
        const child = spawn(command, args, { cwd });
        let stdout = "";
        let stderr = "";
        let timedOut = false;

        const timer = setTimeout(() => {
            timedOut = true;
            child.kill("SIGKILL");
        }, timeoutMs);

        child.stdout.on("data", (data) => {
            stdout += data.toString();
        });

        child.stderr.on("data", (data) => {
            stderr += data.toString();
        });

        if (stdin !== undefined) {
            child.stdin.on("error", () => {});
            child.stdin.end(stdin);
        }

        child.on("close", (exitCode) => {
            clearTimeout(timer);
            resolve({ timedOut, stdout, stderr, exitCode });
        });

        child.on("error", (error) => {
            clearTimeout(timer);
            reject(error);
        });
    });
}

async function runInDocker(tempDir, containerName) {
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
            "online-judge",
        ]);

        let stdout = "";
        let stderr = "";
        let timedOut = false;

        const timeout = setTimeout(() => {
            timedOut = true;
            spawn("docker", ["kill", containerName]);
        }, RUN_TIMEOUT_MS);

        docker.stdout.on("data", (data) => {
            stdout += data.toString();
        });

        docker.stderr.on("data", (data) => {
            stderr += data.toString();
        });

        docker.on("close", (exitCode) => {
            clearTimeout(timeout);
            if (timedOut) {
                return resolve({
                    status: "TLE",
                    stdout: "",
                    stderr: "Time Limit Exceeded",
                    exitCode: null,
                });
            }
            return resolve({ status: "OK", stdout, stderr, exitCode });
        });

        docker.on("error", (error) => {
            clearTimeout(timeout);
            reject(error);
        });
    });
}

async function runLocally(tempDir, stdin) {
    const exeName = process.platform === "win32" ? "main.exe" : "main";
    const exePath = path.join(tempDir, exeName);

    let compileRes;
    try {
        compileRes = await runProcess("g++", ["main.cpp", "-o", exePath], {
            cwd: tempDir,
            timeoutMs: COMPILE_TIMEOUT_MS,
        });
    } catch (err) {
        if (err.code === "ENOENT") {
            throw new Error("Neither Docker nor g++ is installed to run C++ code.");
        }
        throw err;
    }

    if (compileRes.timedOut) {
        return {
            status: "TLE",
            stdout: "",
            stderr: "Compilation Time Limit Exceeded",
            exitCode: null,
        };
    }

    if (compileRes.exitCode !== 0) {
        return {
            status: "OK",
            stdout: compileRes.stdout,
            stderr: compileRes.stderr,
            exitCode: compileRes.exitCode,
        };
    }

    const execRes = await runProcess(exePath, [], {
        cwd: tempDir,
        stdin,
        timeoutMs: RUN_TIMEOUT_MS,
    });

    if (execRes.timedOut) {
        return {
            status: "TLE",
            stdout: "",
            stderr: "Time Limit Exceeded",
            exitCode: null,
        };
    }

    return {
        status: "OK",
        stdout: execRes.stdout,
        stderr: execRes.stderr,
        exitCode: execRes.exitCode,
    };
}

export async function cppRunner(code, stdin = "") {
    const jobId = uuid();
    const containerName = `job-${jobId}`;
    const tempDir = path.resolve("temp", jobId);

    await fs.mkdir(tempDir, { recursive: true });
    await fs.writeFile(path.join(tempDir, "main.cpp"), code);
    await fs.writeFile(path.join(tempDir, "input.txt"), stdin);

    try {
        if (process.env.CPP_RUNNER === "local") {
            return await runLocally(tempDir, stdin);
        }

        try {
            return await runInDocker(tempDir, containerName);
        } catch (err) {
            if (err.code === "ENOENT") {
                return await runLocally(tempDir, stdin);
            }
            throw err;
        }
    } finally {
        await fs.rm(tempDir, { recursive: true, force: true });
    }
}
