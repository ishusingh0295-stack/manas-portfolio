import {
  X,
  RotateCcw,
  Play,
  Pause,
  Camera,
  Volume2,
  VolumeX,
  Compass,
  BatteryCharging,
  Wind,
  Smartphone,
  ArrowUp,
  ArrowDown,
} from "lucide-react";
import { DIFFICULTIES } from "./constants";

function getCompassLabel(deg) {
  const dirs = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];
  return dirs[Math.round(deg / 45) % 8];
}

export default function GameHUD({
  gameState,
  difficulty,
  onSelectDifficulty,
  cameraMode,
  onToggleCamera,
  gyroEnabled,
  onToggleGyro,
  onRecenterGyro,
  telemetry,
  checkpointIndex,
  totalCheckpoints,
  elapsedTime,
  missionResult,
  bestScore,
  isMuted,
  onToggleMute,
  onTogglePause,
  onStartOrRestart,
  onClose,
  onVerticalInput,
}) {
  const { speed, altitude, battery, heading, distance = 0, turbo = false, flightStatus } = telemetry;

  return (
    <>
      {/* Top Aerospace Flight Strip */}
      <div className="absolute top-0 left-0 right-0 p-2.5 sm:p-5 flex flex-wrap items-start justify-between gap-2 pointer-events-none">
        <div className="flex items-center gap-1.5 sm:gap-2.5 flex-wrap">
          <div className="bg-zinc-950/80 backdrop-blur-md border border-zinc-700/80 rounded-lg px-2.5 py-1.5 sm:px-3.5 sm:py-2 flex items-center gap-2">
            <span
              className={`w-2 h-2 rounded-full shrink-0 ${
                flightStatus === "WIND ZONE"
                  ? "bg-sky-400 animate-pulse"
                  : flightStatus === "HARD IMPACT" || flightStatus === "BATTERY DEPLETED"
                  ? "bg-red-500"
                  : "bg-emerald-400"
              }`}
            />
            <div>
              <div className="text-[9px] sm:text-[10px] font-mono uppercase tracking-widest text-zinc-400">
                Status
              </div>
              <div className="text-[11px] sm:text-sm font-mono font-semibold text-white">
                {flightStatus}
              </div>
            </div>
          </div>

          <div className="bg-zinc-950/80 backdrop-blur-md border border-zinc-700/80 rounded-lg px-2.5 py-1.5 sm:px-3.5 sm:py-2">
            <div className="text-[9px] sm:text-[10px] font-mono uppercase tracking-widest text-zinc-400">
              Mode • Checkpoints
            </div>
            <div className="text-[11px] sm:text-sm font-mono font-semibold text-yellow-400">
              {difficulty === "open"
                ? `CP ${checkpointIndex} • OPEN`
                : `${checkpointIndex}/${totalCheckpoints} • PAD B`}
            </div>
          </div>

          <div className="hidden sm:flex bg-zinc-950/80 backdrop-blur-md border border-zinc-700/80 rounded-lg px-3.5 py-2 items-center gap-2">
            <Compass className="w-4 h-4 text-zinc-300" />
            <div className="font-mono text-xs sm:text-sm font-semibold text-white">
              {String(Math.round(heading)).padStart(3, "0")}° {getCompassLabel(heading)}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2 pointer-events-auto">
          <button
            type="button"
            onClick={onToggleGyro}
            title="Toggle Mobile Gyroscope Control"
            className={`flex items-center gap-1 px-2.5 py-2 rounded-lg border text-xs font-mono transition-colors cursor-pointer ${
              gyroEnabled
                ? "bg-yellow-500 text-zinc-950 border-yellow-400 font-bold"
                : "bg-zinc-950/85 text-zinc-300 border-zinc-700 hover:border-yellow-500"
            }`}
          >
            <Smartphone className="w-4 h-4" />
            <span className="hidden sm:inline">GYRO</span>
          </button>

          {gyroEnabled && gameState === "playing" && (
            <button
              type="button"
              onClick={onRecenterGyro}
              className="px-2.5 py-2 rounded-lg bg-zinc-950/85 border border-zinc-700 hover:border-sky-400 text-[11px] font-mono text-sky-300 cursor-pointer"
            >
              ZERO
            </button>
          )}

          <button
            type="button"
            onClick={onToggleCamera}
            title="Switch Camera (C)"
            className="flex items-center gap-1.5 px-2.5 py-2 rounded-lg bg-zinc-950/85 border border-zinc-700 hover:border-yellow-500 text-xs font-mono text-zinc-200 transition-colors cursor-pointer"
          >
            <Camera className="w-4 h-4 text-yellow-400" />
            <span className="hidden sm:inline">
              {cameraMode === "fpv" ? "FPV" : "3RD"}
            </span>
          </button>

          {(gameState === "playing" || gameState === "paused") && (
            <button
              type="button"
              onClick={onTogglePause}
              aria-label={gameState === "paused" ? "Resume" : "Pause"}
              className="p-2 rounded-lg bg-zinc-950/85 border border-zinc-700 hover:border-yellow-500 text-zinc-200 transition-colors cursor-pointer"
            >
              {gameState === "paused" ? (
                <Play className="w-4 h-4" />
              ) : (
                <Pause className="w-4 h-4" />
              )}
            </button>
          )}

          <button
            type="button"
            onClick={onToggleMute}
            aria-label={isMuted ? "Unmute" : "Mute"}
            className="p-2 rounded-lg bg-zinc-950/85 border border-zinc-700 hover:border-yellow-500 text-zinc-200 transition-colors cursor-pointer"
          >
            {isMuted ? (
              <VolumeX className="w-4 h-4 text-zinc-500" />
            ) : (
              <Volume2 className="w-4 h-4 text-zinc-200" />
            )}
          </button>

          <button
            type="button"
            onClick={onClose}
            aria-label="Exit Testing Facility"
            className="p-2 rounded-lg bg-zinc-950/85 border border-zinc-700 hover:border-red-500 text-zinc-200 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* FPV Crosshair Reticle */}
      {gameState === "playing" && cameraMode === "fpv" && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-8 h-8 border border-white/40 rounded-full flex items-center justify-center">
            <div className="w-1 h-1 bg-yellow-400 rounded-full" />
          </div>
        </div>
      )}

      {/* Mobile Altitude Controls (helpful for Gyro / Touch play) */}
      {gameState === "playing" && (
        <div className="sm:hidden absolute bottom-20 right-4 flex flex-col gap-2 pointer-events-auto">
          <button
            type="button"
            onTouchStart={() => onVerticalInput(1)}
            onTouchEnd={() => onVerticalInput(0)}
            onMouseDown={() => onVerticalInput(1)}
            onMouseUp={() => onVerticalInput(0)}
            aria-label="Climb"
            className="p-3.5 rounded-full bg-zinc-950/85 border border-zinc-600 active:border-yellow-400 text-white"
          >
            <ArrowUp className="w-5 h-5" />
          </button>
          <button
            type="button"
            onTouchStart={() => onVerticalInput(-1)}
            onTouchEnd={() => onVerticalInput(0)}
            onMouseDown={() => onVerticalInput(-1)}
            onMouseUp={() => onVerticalInput(0)}
            aria-label="Descend"
            className="p-3.5 rounded-full bg-zinc-950/85 border border-zinc-600 active:border-yellow-400 text-white"
          >
            <ArrowDown className="w-5 h-5" />
          </button>
        </div>
      )}

      {/* Bottom Flight Telemetry Bar */}
      {gameState === "playing" && (
        <div className="absolute bottom-3 left-2.5 right-2.5 sm:bottom-4 sm:left-4 sm:right-4 flex items-end justify-between pointer-events-none">
          <div className="flex items-center gap-2 sm:gap-3 bg-zinc-950/80 backdrop-blur-md border border-zinc-700/80 rounded-lg px-3 py-2 sm:px-4 sm:py-2.5 font-mono">
            <div>
              <div className="text-[9px] sm:text-[10px] text-zinc-400 uppercase">SPD</div>
              <div className="text-xs sm:text-base font-semibold text-white">
                {speed.toFixed(1)} <span className="text-[9px] sm:text-[10px] text-zinc-400">m/s</span>
              </div>
            </div>
            <div className="w-px h-6 sm:h-7 bg-zinc-800" />
            <div>
              <div className="text-[9px] sm:text-[10px] text-zinc-400 uppercase">ALT</div>
              <div className="text-xs sm:text-base font-semibold text-white">
                {altitude.toFixed(1)} <span className="text-[9px] sm:text-[10px] text-zinc-400">m</span>
              </div>
            </div>
            <div className="w-px h-6 sm:h-7 bg-zinc-800" />
            <div className="flex items-center gap-1">
              <BatteryCharging
                className={`w-3.5 h-3.5 sm:w-4 sm:h-4 ${
                  battery > 25 ? "text-emerald-400" : "text-red-400"
                }`}
              />
              <div>
                <div className="text-[9px] sm:text-[10px] text-zinc-400 uppercase">BAT</div>
                <div className="text-xs sm:text-base font-semibold text-white">
                  {Math.max(0, Math.round(battery))}%
                </div>
              </div>
            </div>
            <div className="w-px h-6 sm:h-7 bg-zinc-800" />
            <div>
              <div className="text-[9px] sm:text-[10px] text-zinc-400 uppercase">DIST</div>
              <div className="text-xs sm:text-base font-semibold text-sky-400">
                {distance}m
              </div>
            </div>
            <div className="w-px h-7 bg-zinc-800 hidden sm:block" />
            <div className="hidden sm:block">
              <div className="text-[10px] text-zinc-400 uppercase">TIME</div>
              <div className="text-sm sm:text-base font-semibold text-yellow-400">
                {elapsedTime.toFixed(1)}s
              </div>
            </div>
            {turbo && (
              <>
                <div className="w-px h-7 bg-zinc-800" />
                <span className="text-xs font-bold text-amber-400 animate-pulse">
                  TURBO
                </span>
              </>
            )}
          </div>

          <div className="hidden md:flex items-center gap-2 bg-zinc-950/75 border border-zinc-800 rounded-lg px-3 py-2 text-[11px] font-mono text-zinc-400">
            <kbd className="bg-zinc-800 px-1.5 py-0.5 rounded text-zinc-200">WASD</kbd>
            <span>Fly</span>
            <kbd className="bg-zinc-800 px-1.5 py-0.5 rounded text-zinc-200">Q/E</kbd>
            <span>Yaw</span>
            <kbd className="bg-zinc-800 px-1.5 py-0.5 rounded text-zinc-200">Space/Shift</kbd>
            <span>Alt</span>
            <kbd className="bg-zinc-800 px-1.5 py-0.5 rounded text-amber-300">F</kbd>
            <span>Turbo</span>
            <kbd className="bg-zinc-800 px-1.5 py-0.5 rounded text-zinc-200">C</kbd>
            <span>Cam</span>
          </div>
        </div>
      )}

      {/* Pre-Flight / Pause / Mission Complete / Impact Overlay */}
      {gameState !== "playing" && (
        <div className="absolute inset-0 bg-black/50 backdrop-blur-[2px] flex items-center justify-center p-3 sm:p-4">
          <div className="max-w-lg w-full max-h-[90dvh] overflow-y-auto rounded-xl border border-zinc-700 bg-zinc-950/95 p-5 sm:p-7 text-left shadow-2xl">
            <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-widest text-zinc-400">
              <span>AEROSPACE TEST BAY 01 // MAVIC 3 PRO</span>
              <span className="text-yellow-400">BEST {bestScore} PTS</span>
            </div>

            <h2 className="mt-3 text-2xl sm:text-3xl font-bold text-white">
              {gameState === "ready"
                ? "Industrial Drone Testing Facility"
                : gameState === "paused"
                ? "Simulation Paused"
                : gameState === "complete"
                ? missionResult?.usedShortcut
                  ? "Shortcut Landing Logged"
                  : "Full Mission Complete"
                : "Test Flight Terminated"}
            </h2>

            {gameState === "complete" && missionResult && (
              <div className="mt-4 space-y-2 rounded-lg bg-zinc-900 border border-zinc-800 p-3.5 font-mono text-xs">
                <div className="flex justify-between text-zinc-300">
                  <span>Checkpoints ({missionResult.checkpointsPassed}/{totalCheckpoints})</span>
                  <span className="text-yellow-400">+{missionResult.cpScore}</span>
                </div>
                <div className="flex justify-between text-zinc-300">
                  <span>Precision Landing (Pad B)</span>
                  <span className="text-emerald-400">+{missionResult.landingScore}</span>
                </div>
                <div className="flex justify-between text-zinc-300">
                  <span>Time & Battery Bonus</span>
                  <span className="text-sky-400">+{missionResult.bonusScore}</span>
                </div>
                {missionResult.usedShortcut && (
                  <div className="text-[11px] text-amber-400 pt-1">
                    Shortcut taken — skipped checkpoints reduced final score.
                  </div>
                )}
                <div className="border-t border-zinc-800 pt-2 flex justify-between text-sm font-bold text-white">
                  <span>TOTAL SCORE</span>
                  <span className="text-yellow-400">{missionResult.totalScore} PTS</span>
                </div>
              </div>
            )}

            <p className="mt-3 text-sm text-zinc-300 leading-relaxed">
              Fly <span className="text-white font-semibold">Standard</span> or
              the extended 130m{" "}
              <span className="text-yellow-400 font-semibold">Precision</span>{" "}
              course to Pad B, or choose{" "}
              <span className="text-sky-400 font-semibold">Open Sky</span> to
              exit the hangar door into infinite open-air flight.
            </p>

            {/* Difficulty Selector */}
            <div className="mt-4">
              <div className="text-[11px] font-mono uppercase tracking-wider text-zinc-400 mb-2">
                Simulation Difficulty
              </div>
              <div className="grid grid-cols-3 gap-2">
                {Object.entries(DIFFICULTIES).map(([key, cfg]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => onSelectDifficulty(key)}
                    className={`rounded-lg py-2.5 px-3 text-center text-xs font-mono font-semibold border transition-colors cursor-pointer ${
                      difficulty === key
                        ? "bg-yellow-500 text-zinc-950 border-yellow-400"
                        : "bg-zinc-900 text-zinc-300 border-zinc-800 hover:border-zinc-600"
                    }`}
                  >
                    {cfg.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-5 flex gap-2.5">
              <button
                type="button"
                onClick={gameState === "paused" ? onTogglePause : onStartOrRestart}
                className="flex-1 flex items-center justify-center gap-2 rounded-lg bg-yellow-500 hover:bg-yellow-400 px-5 py-3 text-sm font-bold text-zinc-950 transition-colors cursor-pointer"
              >
                {gameState === "paused" ? (
                  <>
                    <Play className="w-4 h-4 fill-zinc-950" /> Resume Flight
                  </>
                ) : gameState === "ready" ? (
                  <>
                    <Play className="w-4 h-4 fill-zinc-950" /> Begin Flight Test
                  </>
                ) : (
                  <>
                    <RotateCcw className="w-4 h-4" /> Restart Test
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={onClose}
                className="rounded-lg border border-zinc-700 bg-zinc-900 hover:bg-zinc-800 px-4 py-3 text-sm font-medium text-zinc-200 transition-colors cursor-pointer"
              >
                Exit
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
