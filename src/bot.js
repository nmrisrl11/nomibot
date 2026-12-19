import { durations } from "./timing.js";
import { startRoutine, visits, tours, continueVisit, play, advance } from "./routines.js";
import { creditContent, planVisit, visitPose, spriteX } from "./credits.js";
import { chooseHello, helloPose, tapLengths, tapMood } from "./reactions.js";
import {
	tossSpeed,
	samplePointer,
	setLanding,
	releaseDrag,
	planReturn,
	carryPose,
} from "./drag.js";
import { drawCharacter } from "./draw.js";
import { characters, registerBots } from "./characters.js";

export function defineBot() {
	customElements.define(
		"nomi-bot",
		class extends HTMLElement {
			static register = registerBots;
			static get roster() {
				return [...characters.values()].map(
					({ name, id, trait, accent, personality, signature }) => ({
						name,
						id,
						trait,
						accent,
						personality,
						signature,
					}),
				);
			}
			static preview(canvas, id, frame) {
				const character = characters.get(id);
				if (!character) return;
				const ctx = canvas.getContext("2d");
				ctx.save();
				ctx.translate(-16, 0);
				drawCharacter(
					ctx,
					12,
					["idle", "idle", "wave", "signature"][frame],
					null,
					0,
					null,
					{ character, direction: 1, preview: frame },
					null,
				);
				ctx.restore();
			}
			get character() {
				return (
					characters.get(this.getAttribute("character")?.toLowerCase()) ?? characters.get("twig")
				);
			}
			get mood() {
				return this.character.memory.mood();
			}
			resetTrust() {
				document.dispatchEvent(new CustomEvent("nomibot-reset", { detail: this.character.id }));
				this.character.memory.remember(0);
			}
			static observedAttributes = ["mode", "paused", "seasonal", "character", "credit"];
			connectedCallback() {
				this.cleanup?.();
				const root = this.shadowRoot ?? this.attachShadow({ mode: "open" });
				const style = document.createElement("style");
				style.textContent = `
 :host{display:inline-block;position:relative;width:128px;max-width:100%;vertical-align:middle}
 i{position:absolute;pointer-events:none;width:14px;height:12px;background:#ef536b;clip-path:polygon(14% 0,43% 0,43% 17%,57% 17%,57% 0,86% 0,86% 17%,100% 17%,100% 50%,86% 50%,86% 67%,71% 67%,71% 83%,57% 83%,57% 100%,43% 100%,43% 83%,29% 83%,29% 67%,14% 67%,14% 50%,0 50%,0 17%,14% 17%)}
 button{display:block;background:none;border:0;padding:0;width:100%;cursor:pointer;border-radius:6px;touch-action:none;user-select:none;-webkit-tap-highlight-color:transparent}
 button[data-dragging]{cursor:grabbing}
 button:disabled{cursor:default}
 button:focus-visible{background:#5387ec30;outline:2px solid #5387ec;outline-offset:-3px}
button:focus-visible canvas{box-shadow:inset 0 3px #4075d9,inset 0 -3px #4075d9}
 canvas{display:block;width:100%;height:auto;image-rendering:pixelated}`;
				const character = this.character;
				const memory = character.memory;
				const { remember, recover } = memory;
				recover();
				const button = document.createElement("button");
				button.type = "button";
				button.setAttribute("aria-label", "Say hello to " + character.name);
				button.setAttribute("aria-keyshortcuts", "P");
				button.setAttribute(
					"aria-description",
					"Rub " + character.name + "’s head back and forth or press P to pet.",
				);
				const canvas = document.createElement("canvas");
				canvas.width = 64;
				canvas.height = 36;
				button.append(canvas);
				const gift = document.createElement("i");
				gift.setAttribute("aria-hidden", "true");
				gift.hidden = true;
				root.replaceChildren(style, button, gift);
				const ctx = canvas.getContext("2d");
				const motion = matchMedia("(prefers-reduced-motion: reduce)");
				let visible = false,
					timer,
					frame = 0,
					age = 0,
					taps = 0,
					lastTap = -Infinity,
					previousMood,
					tapTimer;
				function clearTap() {
					clearTimeout(tapTimer);
					reaction = null;
					lastTap = -Infinity;
				}
				let reaction = null,
					pointer = null;
				const routine = () => ({
					...startRoutine(),
					character,
					month: this.hasAttribute("seasonal") ? new Date().getMonth() + 1 : 0,
				});
				let state = routine();
				const targetId = this.getAttribute("credit");
				const credit = targetId ? (this.getRootNode().getElementById?.(targetId) ?? null) : null;
				const mode = () => this.getAttribute("mode") ?? "auto";
				let lastToss = -Infinity,
					tosses = 0;
				let cursor = null,
					lastPet = -Infinity;
				const forgetCursor = () => {
					cursor = null;
					state.tracking = null;
				};
				const resetMemory = (ev) => {
					if (ev.detail !== character.id) return;
					tosses = 0;
					state.milestone = false;
					lastToss = lastPet = -Infinity;
					forgetCursor();
				};
				const trackCursor = (event) => {
					if (
						event.pointerType !== "mouse" ||
						event.buttons ||
						motion.matches ||
						!visible ||
						button.disabled ||
						mode() !== "auto"
					)
						return;
					if (memory.trust < 3 && memory.trust > -2) return;
					const box = this.getBoundingClientRect();
					if (!box.width) return;
					cursor = { x: ((event.clientX - box.left) * 64) / box.width, until: frame + 24 };
				};
				function approach() {
					state.tracking = null;
					if (
						!cursor ||
						cursor.until <= frame ||
						state.requested ||
						state.visiting ||
						(credit && state.visitIn <= 0)
					)
						return false;
					if (!["idle", "look", "nod", "type"].includes(state.action)) return false;
					const friendly = memory.trust >= 3;
					if (!friendly && memory.trust > -2) return false;
					const delta = cursor.x - state.x;
					const distance = Math.abs(delta);
					const gaze = Math.sign(delta);
					// Leave the head still within reach so a cautious Twig can be petted.
					if (!friendly && (distance > 30 || distance < 10)) return false;
					state.action = "idle";
					const direction = friendly ? gaze : -gaze;
					const next = Math.max(16, Math.min(48, state.x + direction));
					const moving = next !== state.x && (friendly ? distance > 6 : distance < 22);
					state.tracking = { gaze, moving };
					if (moving) {
						state.direction = direction;
						state.x = next;
					}
					state.visitIn--;
					return true;
				}
				let press = null,
					drag = null,
					ignoreClick = false;
				let stroke = null,
					currentPose = null;
				let hello = null,
					lastHello,
					pendingTarget = null,
					stillTimer;
				function stopHello() {
					hello = null;
					pendingTarget = null;
					clearTimeout(stillTimer);
				}
				// Move the hit area with Twig, keeping the host's layout box fixed.
				const positionVisit = (hostBox) => {
					if (!credit || state.action === "credit" || !visits.includes(state.action)) {
						return null;
					}
					state.route ??= planVisit(state, credit);
					const box = hostBox ?? this.getBoundingClientRect();
					const name = credit.getBoundingClientRect();
					const pose = visitPose(state, box, name, motion.matches);
					// A new preview can start from the current letter, without a trip back to the floor.
					if (
						state.requested &&
						!state.route.returning &&
						state.action !== "lean" &&
						state.elapsed >= 16 &&
						state.duration - state.elapsed > 16 &&
						pose.y === name.top + 3 &&
						name.width > 0
					) {
						const from = (pose.x - name.left) / name.width;
						if (["sit", "cross", "peek"].includes(state.requested)) {
							continueVisit(state, credit, state.requested, from);
							state.requested = null;
						} else {
							const route = state.route;
							route.returning = true;
							route.end = from;
							route.back = Math.ceil((Math.abs(route.edge - from) * name.width) / 16) * 8;
							state.elapsed = 16 + route.out + route.hold;
							state.duration = state.elapsed + route.back + 16;
						}
					}
					return pose;
				};
				const paint = () => {
					let hostBox = null;
					const getBox = () => (hostBox ??= this.getBoundingClientRect());
					const x = spriteX(mode(), frame, state);
					let pose = positionVisit(
						credit && state.action !== "credit" && visits.includes(state.action) ? getBox() : null,
					);
					let transform = "";
					let clipPath = "inset(0 " + ((48 - x) / 64) * 100 + "% 0 " + ((x - 16) / 64) * 100 + "%)";
					if (pose || hello || drag) {
						const box = getBox();
						if (hello) {
							pose = helloPose(hello, pose, box, credit.getBoundingClientRect(), x);
						}
						if (reaction && pose?.clip !== undefined && !drag) {
							// Rise just enough to show the face, then duck back to the saved depth.
							const reveal = motion.matches
								? 1
								: Math.min(1, age / 4, (tapLengths[reaction] - age) / 4);
							pose.y -= Math.max(0, pose.y - pose.clip - (8 * box.width) / 64) * reveal;
						}
						if (drag) {
							const home = pose
								? {
										x: pose.x - box.left,
										y: pose.y - box.top,
										clip: pose.clip !== undefined ? pose.clip - box.top : undefined,
									}
								: {
										x: (x * box.width) / 64,
										y: (33 * box.width) / 64,
									};
							pose = carryPose(drag, home, box.width / 64);
							pose.x += box.left;
							pose.y += box.top;
							if (pose.clip !== undefined) pose.clip += box.top;
							if (reaction === "pet" && pose.clip !== undefined) {
								pose.y -= Math.max(0, pose.y - pose.clip) * Math.min(1, age / 10);
							}
						}
						const dx = Math.round(pose.x - box.left - (x * box.width) / 64);
						const dy = Math.round(pose.y - box.top - (33 * box.width) / 64);
						transform = "translate(" + dx + "px," + dy + "px)";
						const cut = pose.clip === undefined ? 0 : Math.max(0, box.bottom + dy - pose.clip);
						clipPath =
							"inset(0 " +
							((48 - x) / 64) * 100 +
							"% " +
							Math.round(cut) +
							"px " +
							((x - 16) / 64) * 100 +
							"%)";
					}
					const sending = !drag && !reaction && hello && pose.action === "send" && !motion.matches;
					const giving =
						credit &&
						mode() === "auto" &&
						state.action === "credit" &&
						!reaction &&
						!hello &&
						!drag;
					const f = sending ? pose.time + 2 : state.elapsed;
					const showGift = (giving || sending) && f >= 12 && f < 44;
					let giftLeft = "";
					let giftTop = "";
					if (showGift) {
						const box = getBox();
						const target = sending
							? credit
							: (creditContent(credit).querySelector("strong") ?? credit);
						const name = target.getBoundingClientRect();
						const progress = Math.min(1, (f - 12) / 18);
						const gx = name.left + name.width * (sending ? hello.target : 0.5) - box.left;
						const gy = name.top - box.top - 18;
						const startX = sending ? pose.x - box.left - 7 : 4;
						const startY = sending ? pose.y - box.top - box.width * 0.22 - 6 : 12;
						const endY = sending && hello.onText ? pose.y - box.top - box.width * 0.48 - 6 : gy;
						giftLeft = Math.round(startX + (gx - 7 - startX) * progress) + "px";
						giftTop =
							Math.round(startY + (endY - startY) * progress - 12 * Math.sin(Math.PI * progress)) +
							"px";
					}
					button.style.transform = transform;
					button.style.clipPath = clipPath;
					currentPose = pose;
					drawCharacter(
						ctx,
						frame,
						mode(),
						drag && reaction !== "pet" ? null : reaction,
						age,
						pose?.gaze ?? pointer,
						state,
						pose,
					);
					gift.hidden = !showGift;
					if (showGift) {
						gift.style.left = giftLeft;
						gift.style.top = giftTop;
					}
				};
				function tick() {
					if (reaction === "pet") {
						if (++age >= tapLengths.pet) {
							if (
								drag?.grumpy &&
								(currentPose?.action === "grumpy" ||
									currentPose?.clip !== undefined ||
									currentPose?.action === "dizzy")
							) {
								if (currentPose.clip === undefined) {
									drag.retreat = null;
									planReturn(drag, canvas.getBoundingClientRect().width / 64);
								}
								drag.release = drag.returnAt;
							}
							clearTap();
						}
					} else if (press && !ignoreClick) return;
					else if (drag) {
						drag.age++;
						if (drag.id === null && ++drag.release >= drag.returnAt + drag.steps) drag = null;
					} else if (press) return;
					else if (reaction) {
						if (++age >= tapLengths[reaction]) clearTap();
					} else if (hello) {
						if (++hello.frame >= 7 + hello.hold + 2 * hello.travel) stopHello();
					} else {
						frame++;
						if (frame % 80 === 0) recover();
						if (mode() === "auto") {
							state.quiet = (state.quiet ?? 0) + 1;
							if (!approach()) advance(state, credit);
							// Only the breath and sleep marks change while resting.
							if (
								state.resting &&
								(state.action === "nap" || (state.action === "lean" && state.elapsed === 40)) &&
								frame % 4 !== 0
							)
								return;
						}
						if (pendingTarget !== null) startHello(pendingTarget);
					}
					paint();
				}
				const refresh = () => {
					clearInterval(timer);
					button.disabled = this.hasAttribute("paused");
					if (button.disabled || !visible || document.hidden || motion.matches) {
						cancelDrag();
						forgetCursor();
						pointer = null;
					}
					if (motion.matches) {
						clearTap();
						stopHello();
						frame = mode() === "hop" ? 5 : 12;
						state = routine();
					}
					paint();
					if (!button.disabled && visible && !document.hidden && !motion.matches)
						timer = setInterval(tick, 1000 / 16);
				};
				this.update = (reset) => {
					if (reset) {
						taps = 0;
						forgetCursor();
						cancelDrag();
						clearTap();
						stopHello();
						frame = 0;
						state = routine();
						pointer = null;
					}
					refresh();
				};
				this.greet = (pose = "credit") => {
					wake();
					cancelDrag();
					clearTap();
					stopHello();
					if (
						!credit ||
						button.disabled ||
						mode() !== "auto" ||
						!(pose === "tour" || visits.includes(pose))
					)
						return;
					state.stops = pose === "tour" && !motion.matches ? tours[0].slice(1) : [];
					if (pose === "tour") pose = motion.matches ? "sit" : "cross";
					if (motion.matches) {
						Object.assign(state, {
							x: 16,
							action: pose,
							elapsed: 32,
							duration: durations[pose],
							route: null,
						});
						paint();
						return;
					}
					state.requested = pose;
					if (visits.includes(state.action)) {
						state.visitIn = 0;
						if ((state.action === "lean" && state.elapsed >= 14) || state.action === "credit") {
							state.elapsed = Math.max(state.elapsed, state.duration - 18);
						}
						return;
					}
					state.visitIn = 0;
					state.action = "idle";
					state.duration = 1;
					state.elapsed = 0;
					state.visiting = false;
					paint();
				};
				function cancelDrag() {
					stroke = null;
					const id = press?.id;
					button.removeAttribute("data-dragging");
					press = null;
					drag = null;
					if (id != null && button.hasPointerCapture(id)) button.releasePointerCapture(id);
				}
				function pet() {
					if (button.disabled || drag?.id != null) return;
					const now = performance.now();
					if (now - lastPet >= 900) {
						lastPet = now;
						if (memory.trust < 3) {
							remember(memory.trust + 1);
							state.milestone = memory.trust === 3;
						} else state.milestone = false;
					}
					tosses = 0;
					lastToss = -Infinity;
					clearTap();
					reaction = "pet";
					age = motion.matches ? 12 : 0;
					if (motion.matches)
						tapTimer = setTimeout(() => {
							clearTap();
							paint();
						}, 1500);
					paint();
				}
				button.onkeydown = (event) => {
					if (
						event.key.toLowerCase() === "p" &&
						!event.repeat &&
						!event.ctrlKey &&
						!event.metaKey &&
						!event.altKey
					)
						pet();
				};
				// A short sideways stroke and reversal on the screen or sprout is a pet.
				// Leaving the head or pulling vertically hands the gesture to dragging.
				function rubHead(event) {
					const rect = canvas.getBoundingClientRect();
					const scale = rect.width / 64;
					const x = (event.clientX - rect.left) / scale - spriteX(mode(), frame, state);
					const y = (event.clientY - rect.top) / scale;
					if (Math.abs(x) > 11 || y < 4 || y > 21) {
						stroke = null;
						return false;
					}
					if (!stroke || event.timeStamp - stroke.time > 700) {
						stroke = { start: x, tip: x, time: event.timeStamp };
						return true;
					}
					const dir = Math.sign(stroke.tip - stroke.start);
					if (!dir || dir * (x - stroke.tip) > 0) stroke.tip = x;
					else if (Math.abs(stroke.tip - stroke.start) >= 3 && dir * (stroke.tip - x) >= 3) {
						if (press) {
							press.petting = true;
							ignoreClick = true;
						}
						pet();
						stroke = null;
					}
					return true;
				}
				button.onpointerdown = (event) => {
					if (button.disabled || !event.isPrimary || event.button !== 0) return;
					ignoreClick = false;
					stroke = null;
					const box = this.getBoundingClientRect();
					const rect = canvas.getBoundingClientRect();
					const scale = rect.width / 64;
					const feetX = rect.left + spriteX(mode(), frame, state) * scale;
					const feetY = rect.top + 33 * scale;
					press = {
						id: event.pointerId,
						head: rubHead(event),
						samples: [],
						startX: event.clientX,
						startY: event.clientY,
						x: feetX - box.left,
						offsetX: feetX - event.clientX,
						offsetY: feetY - event.clientY,
					};
					samplePointer(press, event);
					button.setPointerCapture(event.pointerId);
				};
				const movePointer = (event, releasing = false) => {
					if (press?.id === event.pointerId) {
						const { vx, vy } = samplePointer(press, event);
						const dx = event.clientX - press.startX,
							dy = event.clientY - press.startY;
						if (press.petting) return;
						if (
							!ignoreClick &&
							press.head &&
							!releasing &&
							Math.abs(dy) < canvas.clientWidth / 16 &&
							rubHead(event)
						)
							return;
						if (!ignoreClick && Math.hypot(dx, dy) < 5) return;
						if (!ignoreClick) {
							if (reaction === "pet") clearTap();
							stroke = null;
							ignoreClick = true;
							button.setAttribute("data-dragging", "");
							lastTap = -Infinity;
							drag = { id: press.id, age: 0, homeX: drag?.homeX ?? press.x };
						}
						const box = this.getBoundingClientRect();
						setLanding(
							drag,
							event.clientX + press.offsetX - box.left,
							box,
							(this.parentElement ?? this).getBoundingClientRect(),
							credit?.getBoundingClientRect(),
						);
						drag.y = Math.min(
							drag.floor,
							Math.max(drag.ceiling, event.clientY + press.offsetY - box.top),
						);
						drag.fastUntil = !motion.matches && Math.hypot(vx, vy) >= tossSpeed ? drag.age + 3 : 0;
						paint();
						return;
					}
					if (button.disabled || event.pointerType === "touch" || event.buttons) return;
					rubHead(event);
					if (drag || motion.matches) return;
					const rect = canvas.getBoundingClientRect();
					if (!rect.width) return;
					pointer = (64 * (event.clientX - rect.left)) / rect.width;
				};
				button.onpointermove = (event) => movePointer(event);
				button.onpointerleave = () => {
					if (!press) stroke = null;
					pointer = null;
				};
				button.onpointerup = (event) => {
					if (event.pointerId !== press?.id) return;
					// A short one-way flick can finish before it leaves the head.
					if (press.head && !ignoreClick && Math.abs(event.clientX - press.startX) >= 5)
						movePointer(event, true);
					stroke = null;
					button.removeAttribute("data-dragging");
					if (drag?.id === event.pointerId) {
						const box = this.getBoundingClientRect();
						const scale = box.width / 64;
						const velocity = samplePointer(press, event);
						const tossed = !motion.matches && Math.hypot(velocity.vx, velocity.vy) >= tossSpeed;
						if (tossed) {
							tosses = event.timeStamp - lastToss < 15000 ? tosses + 1 : 1;
							// One toss is play. Repeated throws take several pets to undo.
							remember(tosses === 1 ? memory.trust - 1 : Math.min(-3, memory.trust - 2));
							lastToss = event.timeStamp;
						}
						releaseDrag(
							drag,
							velocity,
							box,
							(this.parentElement ?? this).getBoundingClientRect(),
							credit,
							tossed ? tosses : 0,
						);
						if (tosses >= 3) tosses = 0;
						planReturn(drag, scale);
						pointer = null;
						if (motion.matches) drag = null;
						paint();
					}
					press = null;
				};
				button.onpointercancel = button.onlostpointercapture = (event) => {
					if (event.pointerId !== press?.id) return;
					cancelDrag();
					paint();
				};
				button.onclick = (event) => {
					if (ignoreClick && event.detail !== 0) return;
					// Let the dizzy animation finish instead of looping it on every tap.
					if (reaction === "dizzy") return;
					const now = performance.now();
					taps = now - lastTap < 750 ? taps + 1 : 1;
					lastTap = now;
					const activity = mode() === "auto" ? state.action : mode();
					reaction = tapMood(taps, activity, previousMood, character);
					previousMood = reaction;
					age = motion.matches ? 12 : 0;
					if (motion.matches) {
						clearTimeout(tapTimer);
						tapTimer = setTimeout(() => {
							clearTap();
							paint();
						}, 1500);
					}
					paint();
				};
				let away = null;
				function wake() {
					state.quiet = 0;
					if (!state.resting || button.disabled) return;
					state.resting = false;
					if (state.action === "lean") state.elapsed = state.duration - Math.min(14, state.elapsed);
					else if (state.action === "nap") play(state, "stretch");
				}
				const observer = new IntersectionObserver((entries) => {
					const entering = entries.at(-1).isIntersecting;
					if (!entering && visible) away = Date.now();
					if (entering && !visible) {
						recover();
						if (
							mode() === "auto" &&
							!motion.matches &&
							!button.disabled &&
							!state.requested &&
							(away === null || Date.now() - away >= 20000)
						) {
							wake();
							if (!reaction && !hello) {
								reaction =
									memory.trust <= -2
										? "shy"
										: memory.trust >= 3
											? "love"
											: away === null
												? "wave"
												: "wink";
								age = 0;
							}
						}
					}
					visible = entries.at(-1).isIntersecting;
					refresh();
				});
				observer.observe(this);
				const resize = new ResizeObserver(paint);
				function startHello(target) {
					const base = positionVisit();
					const onText = base && state.action !== "lean";
					// Finish a jump before stopping to greet the visitor.
					if (
						onText &&
						!motion.matches &&
						(state.elapsed < 16 || state.duration - state.elapsed <= 16)
					) {
						pendingTarget = target;
						return;
					}
					pendingTarget = null;
					const activity = reaction ?? (mode() === "auto" ? state.action : mode());
					const kind =
						hello?.kind ??
						chooseHello(activity, lastHello, !motion.matches && activity !== "lean", character);
					lastHello = kind;
					const hold = kind === "hide" ? (onText ? 46 : 70) : kind === "send" ? 44 : 24;
					const name = credit.getBoundingClientRect();
					const distance = onText
						? kind === "send"
							? 0
							: Math.abs(base.x - name.left - target * name.width)
						: base
							? 0
							: ((spriteX(mode(), frame, state) - 16) * canvas.clientWidth) / 64;
					hello = { kind, hold, target, onText, frame: 0, travel: Math.ceil(distance / 16) * 8 };
				}
				const creditEvents = new AbortController();
				const area = this.parentElement ?? this;
				const options = { signal: creditEvents.signal };
				for (const type of ["pointermove", "pointerdown", "keydown", "focusin", "click"])
					area.addEventListener(type, wake, options);
				area.addEventListener("pointermove", trackCursor, options);
				area.addEventListener("pointerleave", forgetCursor, options);
				document.addEventListener("nomibot-reset", resetMemory, options);
				document.addEventListener(
					"nomibot-register",
					(event) => {
						const requested = this.getAttribute("character")?.toLowerCase();
						if (requested && event.detail?.has(requested) && character.id !== requested) {
							this.cleanup();
							this.connectedCallback();
						}
					},
					options,
				);
				if (credit) {
					const respond = (event) => {
						if (press || drag) return;
						if (button.disabled || (event.type !== "click" && event.pointerType !== "mouse"))
							return;
						if (
							event.type === "pointermove" &&
							pendingTarget === null &&
							(!hello || hello.frame >= 7)
						)
							return;
						const name = credit.getBoundingClientRect();
						if (!name.width) return;
						const target =
							event.type === "click" && event.detail === 0
								? 0.5
								: Math.max(0.04, Math.min(0.96, (event.clientX - name.left) / name.width));
						if (hello) {
							if (hello.frame < 7) {
								const elapsed = hello.frame;
								startHello(target);
								hello.frame = elapsed;
							}
							return;
						}
						startHello(target);
						if (motion.matches) {
							hello.frame = 7;
							hello.travel = 0;
							stillTimer = setTimeout(() => {
								stopHello();
								paint();
							}, 1500);
						}
						paint();
					};
					for (const type of ["pointerenter", "pointermove", "click"])
						credit.addEventListener(type, respond, { signal: creditEvents.signal });
					resize.observe(this);
					resize.observe(credit);
					if (this.parentElement) resize.observe(this.parentElement);
				}
				motion.addEventListener("change", refresh, options);
				document.addEventListener("visibilitychange", refresh, options);
				this.cleanup = () => {
					cancelDrag();
					clearTap();
					stopHello();
					creditEvents.abort();
					clearInterval(timer);
					observer.disconnect();
					resize.disconnect();
				};
				refresh();
			}
			attributeChangedCallback(name, before, after) {
				if (before === after) return;
				if (this.update && (name === "character" || name === "credit")) {
					if (
						name === "character" &&
						(before?.toLowerCase() ?? "twig") === (after?.toLowerCase() ?? "twig")
					)
						return;
					this.cleanup?.();
					this.connectedCallback();
					return;
				}
				this.update?.(name !== "paused");
			}
			disconnectedCallback() {
				this.cleanup?.();
				this.cleanup = undefined;
				this.update = undefined;
				this.greet = undefined;
			}
		},
	);
}
