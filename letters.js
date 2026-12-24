<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Gianna's Helluva Website</title>
<meta name="claude:viewport-fit-sides" content="cover">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Josefin+Sans:wght@300;400;600;700&family=Limelight&display=swap">
<style>
:root{--ink:#0a0407;--wine:#2b0811;--blood:#b3122b;--ember:#ff3d4f;--gold:#e8c26a;--bone:#f6ebdd;--font-display:"Limelight",Georgia,serif;--font-body:"Josefin Sans","Helvetica Neue",Arial,sans-serif;color-scheme:dark}
*{box-sizing:border-box}
body{background-color:var(--ink);background-image:radial-gradient(120% 75% at 50% 0%,#3d0b18 0%,var(--ink) 62%);background-repeat:no-repeat;color:var(--bone);font-family:var(--font-body);font-size:16px;line-height:1.5;min-height:100%;margin:0}
.fx{position:fixed;inset:0;overflow:hidden;pointer-events:none;z-index:0}
.rays{position:absolute;left:50%;top:18%;width:190vmax;height:190vmax;margin:-95vmax 0 0 -95vmax;background:repeating-conic-gradient(from 0deg,rgba(232,194,106,.07) 0deg 4deg,transparent 4deg 12deg);-webkit-mask-image:radial-gradient(circle,#000 0%,transparent 38%);mask-image:radial-gradient(circle,#000 0%,transparent 38%);animation:spin 160s linear infinite}
#embers{position:absolute;inset:0;width:100%;height:100%}
@keyframes spin{to{transform:rotate(360deg)}}
.wrap{position:relative;z-index:1;max-width:720px;margin:0 auto;padding-block:2.25rem 3.5rem;padding-left:max(16px,env(safe-area-inset-left,0px));padding-right:max(16px,env(safe-area-inset-right,0px))}
.mast{text-align:center;margin-bottom:1.75rem}
.eyebrow{margin:0;font-size:.78rem;font-weight:600;letter-spacing:.38em;text-transform:uppercase;color:var(--gold)}
.name{margin:.35rem 0 0;font-family:var(--font-display);font-weight:400;font-size:clamp(3.2rem,15vw,6.2rem);line-height:1;letter-spacing:.04em;color:#ffe9ee;text-shadow:0 0 6px #ff6b7d,0 0 22px var(--ember),0 0 54px var(--blood);animation:flicker 5.5s infinite}
@keyframes flicker{0%,18%,22%,62%,66%,100%{opacity:1}20%{opacity:.55}64%{opacity:.7}65%{opacity:.95}}
.rule{display:flex;align-items:center;gap:.8rem;justify-content:center;margin-top:.3rem;padding:.6rem 1rem;color:var(--gold);cursor:default;-webkit-tap-highlight-color:transparent;user-select:none;-webkit-user-select:none}
.vent-wrap .letter{border-color:rgba(143,176,255,.4);box-shadow:inset 0 0 40px rgba(0,0,0,.5),0 0 28px rgba(60,90,200,.25)}
.vent-wrap .ltag{color:#8fb0ff}
.vent-wrap .seal{background:radial-gradient(circle at 35% 30%,#8fb0ff,#3a56b0 60%,#1d2d6d);box-shadow:0 0 14px rgba(90,130,220,.55)}
.rule::before,.rule::after{content:"";height:1px;width:min(22vw,120px);background:linear-gradient(90deg,transparent,var(--gold))}
.rule::after{background:linear-gradient(270deg,transparent,var(--gold))}
.rule i{width:9px;height:9px;background:var(--gold);transform:rotate(45deg);display:block}
.frame{position:relative;text-align:center;padding:1.6rem 1.25rem 2.1rem;background:linear-gradient(180deg,rgba(43,8,17,.86),rgba(14,3,7,.92));border:2px solid var(--gold);outline:1px solid rgba(232,194,106,.4);outline-offset:7px;box-shadow:0 0 60px rgba(179,18,43,.35),inset 0 0 50px rgba(0,0,0,.55)}
.frame::before,.frame::after{content:"";position:absolute;width:16px;height:16px;background:var(--gold);transform:rotate(45deg);top:-9px;left:calc(50% - 8px)}
.frame::after{top:auto;bottom:-9px}
.hearts{position:absolute;inset:0;overflow:hidden;pointer-events:none}
.hearts span{position:absolute;bottom:-2rem;color:#ff7aa8;opacity:0;font-size:var(--s,1.6rem);animation:rise var(--d,4s) ease-in var(--t,0s) infinite}
@keyframes rise{0%{transform:translateY(0) scale(.6);opacity:0}12%{opacity:.95}100%{transform:translateY(-34rem) scale(1.1) rotate(var(--r,12deg));opacity:0}}
.frame.shake{animation:shake .6s cubic-bezier(.36,.07,.19,.97)}
@keyframes shake{10%,90%{transform:translateX(-2px)}20%,80%{transform:translateX(5px)}30%,50%,70%{transform:translateX(-9px)}40%,60%{transform:translateX(9px)}}
.tv{width:min(330px,76vw);margin:-1.2rem auto .35rem;position:relative}
.vox-photo-tv{filter:drop-shadow(0 0 28px rgba(49,243,242,.48));animation:voxBob 4.2s ease-in-out infinite}
.vox-photo-screen{position:relative;width:100%;aspect-ratio:1.48/1;overflow:hidden;background:#060817;border:9px solid #050509;outline:2px solid #31f3f2;box-shadow:0 0 0 4px #160b22,0 0 35px rgba(49,243,242,.4),inset 0 0 35px rgba(0,0,0,.8)}
.vox-photo-screen::before{content:"";position:absolute;inset:0;z-index:5;pointer-events:none;background:linear-gradient(120deg,rgba(255,255,255,.11),transparent 24%,transparent 70%,rgba(255,4,75,.08));mix-blend-mode:screen}
.vox-photo{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0;transition:opacity .12s ease,filter .12s ease}
.vox-normal-1{animation:voxPhotoCycle 9s infinite}
.vox-normal-2{animation:voxPhotoCycle 9s 3s infinite}
.vox-normal-3{animation:voxPhotoCycle 9s 6s infinite}
@keyframes voxPhotoCycle{0%,27%{opacity:1}33%,100%{opacity:0}}
.vox-angry{opacity:0;z-index:3}
.vox-photo-tv[data-mood="angry"] .vox-normal{opacity:0!important;animation:none}
.vox-photo-tv[data-mood="angry"] .vox-angry{opacity:1;filter:saturate(1.35) contrast(1.08);animation:voxRage .14s linear infinite}
.vox-photo-tv[data-mood="angry"] .vox-photo-screen{outline-color:#ff044b;box-shadow:0 0 0 4px #160b22,0 0 42px rgba(255,4,75,.75),inset 0 0 35px rgba(0,0,0,.8)}
@keyframes voxRage{0%{transform:translate(0,0) scale(1)}25%{transform:translate(-3px,1px) scale(1.015)}50%{transform:translate(3px,-1px) scale(1.02)}75%{transform:translate(-2px,0) scale(1.01)}100%{transform:translate(0,0) scale(1)}}
.vox-scanlines{position:absolute;inset:0;z-index:6;pointer-events:none;background:repeating-linear-gradient(to bottom,rgba(0,0,0,.18) 0,rgba(0,0,0,.18) 2px,transparent 2px,transparent 5px);mix-blend-mode:multiply}
.vox-glitch{position:absolute;inset:0;z-index:7;pointer-events:none;opacity:.12;background:linear-gradient(90deg,transparent 0 18%,#31f3f2 18% 19%,transparent 19% 63%,#ff044b 63% 64%,transparent 64%);animation:voxGlitch 1.7s steps(2,end) infinite}
@keyframes voxGlitch{0%,86%,100%{transform:translateX(0)}88%{transform:translateX(-4px)}90%{transform:translateX(5px)}92%{transform:translateX(-2px)}}
@keyframes voxBob{0%,100%{transform:translateY(0)}50%{transform:translateY(-7px)}}
.progress{display:flex;justify-content:center;gap:.9rem;margin:.6rem 0 1.1rem}
.pip{width:11px;height:11px;transform:rotate(45deg);border:1px solid var(--gold);transition:background .4s,box-shadow .4s}
.pip.done{background:var(--gold);box-shadow:0 0 12px rgba(232,194,106,.8)}
.screen{display:flex;flex-direction:column;align-items:center;gap:1rem;position:relative}
.screen.in{animation:enter .55s cubic-bezier(.2,.8,.2,1) both}
@keyframes enter{from{opacity:0;transform:translateY(18px);filter:blur(6px)}to{opacity:1;transform:none;filter:none}}
.count{margin:0;font-size:.75rem;font-weight:600;letter-spacing:.32em;text-transform:uppercase;color:var(--gold)}
.q{margin:0;max-width:24ch;font-size:clamp(1.45rem,5.2vw,2.1rem);font-weight:600;line-height:1.25;text-wrap:balance;color:#fff3ec}
.sub{margin:0;max-width:40ch;color:rgba(246,235,221,.78);font-weight:300;font-size:1.05rem}
.answers{position:relative;width:100%;min-height:150px;display:flex;flex-wrap:wrap;justify-content:center;align-items:flex-start;gap:1rem;margin-top:.6rem}
.btn{position:relative;overflow:hidden;cursor:pointer;font:700 .95rem/1 var(--font-body);letter-spacing:.22em;text-transform:uppercase;text-decoration:none;padding:1.1rem 2.4rem;border-radius:2px;border:2px solid var(--gold);color:var(--bone);background:transparent;transition:transform .2s,filter .2s,background .2s,color .2s;display:inline-block}
.btn:hover{transform:translateY(-2px)}
.btn:focus-visible{outline:3px solid #fff;outline-offset:3px}
.btn.yes{background:linear-gradient(180deg,var(--ember),var(--blood));border-color:var(--gold);box-shadow:0 0 22px rgba(255,61,79,.55)}
.btn.yes::after{content:"";position:absolute;top:0;bottom:0;width:40%;left:-60%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.35),transparent);transform:skewX(-20deg);animation:shine 3.2s ease-in-out infinite}
@keyframes shine{0%{left:-60%}55%,100%{left:130%}}
.btn.no:hover{background:rgba(232,194,106,.14)}
.dodger{transition:transform .28s cubic-bezier(.2,.9,.3,1.25);will-change:transform}
.quip{margin:0;min-height:1.5em;color:var(--gold);font-weight:600;letter-spacing:.12em;text-transform:uppercase;font-size:.8rem}
.glitch{position:relative;margin:0;font-family:var(--font-display);font-weight:400;font-size:clamp(2.2rem,10vw,4.2rem);line-height:1;color:#fff;text-shadow:0 0 18px var(--ember)}
.glitch::before,.glitch::after{content:attr(data-text);position:absolute;inset:0}
.glitch::before{color:#ff2d55;transform:translate(3px,0);clip-path:inset(0 0 55% 0);animation:gl1 1.4s steps(2) infinite}
.glitch::after{color:#3df0ff;transform:translate(-3px,0);clip-path:inset(55% 0 0 0);animation:gl2 1.1s steps(2) infinite}
@keyframes gl1{0%{transform:translate(3px,0)}50%{transform:translate(-4px,2px)}100%{transform:translate(2px,-1px)}}
@keyframes gl2{0%{transform:translate(-3px,0)}50%{transform:translate(4px,-2px)}100%{transform:translate(-2px,1px)}}
.btnrow{display:flex;flex-wrap:wrap;gap:1rem;justify-content:center;margin-top:.4rem}
.sadline{margin:0;font-family:var(--font-display);font-weight:400;font-size:clamp(2rem,9.5vw,3.6rem);line-height:1.05;color:#cfe0ff;text-shadow:0 0 20px rgba(90,130,220,.7);opacity:0;animation:fadeup .9s ease-out 1.3s forwards}
.sad-actions{opacity:0;animation:fadeup .8s ease-out 2.2s forwards}
@keyframes fadeup{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}
.loveline{margin:0;font-family:var(--font-display);font-weight:400;font-size:clamp(2.6rem,13vw,5rem);line-height:1;color:#ffe3ee;text-shadow:0 0 8px #ff86b1,0 0 30px #ff4f92,0 0 60px #c2185b;animation:flicker 6s infinite}
.sign{display:inline-block;margin:0 0 1.2rem;padding:.5rem 1.1rem;border:2px solid #ff5fa2;border-radius:3px;color:#ffd6e8;font-weight:700;font-size:.72rem;letter-spacing:.34em;text-transform:uppercase;text-shadow:0 0 8px #ff5fa2;box-shadow:0 0 16px rgba(255,95,162,.55),inset 0 0 12px rgba(255,95,162,.3);animation:flicker 7s infinite}
.bulbs{position:absolute;inset:-15px;border:5px dotted var(--gold);pointer-events:none;filter:drop-shadow(0 0 5px rgba(232,194,106,.9));animation:chase 1.1s steps(2) infinite}
@keyframes chase{0%{opacity:1}50%{opacity:.35}}
.skyline{position:absolute;left:0;right:0;bottom:0;width:100%;height:28vh}
.skyline .tw{animation:tw 3.4s steps(2) infinite}
@keyframes tw{0%,100%{opacity:1}50%{opacity:.15}}
.carpet{width:min(260px,62%);height:40px;margin:1.6rem auto 0;background:linear-gradient(180deg,#9b1027,#55040f);clip-path:polygon(10% 0,90% 0,100% 100%,0 100%);box-shadow:0 0 30px rgba(179,18,43,.6)}
.foot{margin:1.4rem 0 0;text-align:center;font-size:.72rem;letter-spacing:.3em;text-transform:uppercase;color:rgba(232,194,106,.65)}
.tabs{display:flex;flex-wrap:wrap;justify-content:center;gap:.6rem;margin:0 0 2rem}
.tab{font:700 .72rem/1 var(--font-body);letter-spacing:.24em;text-transform:uppercase;color:var(--bone);background:rgba(10,4,7,.6);cursor:pointer;border:1px solid rgba(232,194,106,.6);border-radius:2px;padding:.95rem 1.15rem;transition:background .2s,box-shadow .2s,transform .2s}
.tab:hover{transform:translateY(-2px);background:rgba(232,194,106,.14)}
.tab:focus-visible{outline:3px solid #fff;outline-offset:3px}
.tab[aria-selected="true"]{background:linear-gradient(180deg,var(--ember),var(--blood));border-color:var(--gold);box-shadow:0 0 20px rgba(255,61,79,.55)}
.panel.in{animation:enter .55s cubic-bezier(.2,.8,.2,1) both}
.btn:disabled:hover{transform:none}
.hd{position:relative;z-index:1;display:flex;flex-direction:column;align-items:center;gap:.55rem;margin-bottom:1.1rem}
.sec-title{margin:0;font-family:var(--font-display);font-weight:400;font-size:clamp(2rem,8vw,3rem);line-height:1.05;color:#ffe9ee;text-shadow:0 0 6px #ff6b7d,0 0 22px var(--ember)}
.banner{margin:0;font-family:var(--font-display);font-weight:400;letter-spacing:.04em;font-size:clamp(1.3rem,5.4vw,2rem);line-height:1.15;color:#ffd6e8;text-shadow:0 0 8px #ff5fa2,0 0 26px #ff2d7a;animation:flicker 6s infinite}
.trivia{display:flex;flex-direction:column;align-items:center;gap:1rem}
.opts{display:grid;gap:.7rem;width:100%;max-width:440px;margin-top:.4rem}
.opt{width:100%;text-transform:none;letter-spacing:.04em;font-size:1.02rem;padding:1rem 1.1rem;text-align:left;line-height:1.3}
.opt:disabled{cursor:default;opacity:.6}
.opt.correct{opacity:1;background:rgba(232,194,106,.22);border-color:#ffe9a8;box-shadow:0 0 18px rgba(232,194,106,.5);color:#fff}
.opt.wrong{opacity:1;background:rgba(224,36,63,.28);border-color:var(--ember)}
.bignum{margin:0;font-family:var(--font-display);font-weight:400;font-size:clamp(3rem,16vw,5.5rem);line-height:1;color:#ffe9ee;text-shadow:0 0 8px #ff6b7d,0 0 30px var(--ember),0 0 60px var(--blood)}
.game-box{position:relative;width:100%;aspect-ratio:16/10;max-width:100%;background:#000;border:2px solid var(--gold);box-shadow:0 0 36px rgba(179,18,43,.5),inset 0 0 30px rgba(0,0,0,.8)}
.game-box iframe{position:absolute;inset:0;width:100%;height:100%;border:0}
.letters{position:relative;z-index:1;display:flex;flex-direction:column;align-items:center}
.letter{position:relative;text-align:left;width:100%;max-width:560px;margin:1.2rem auto 0;padding:1.7rem 1.5rem 1.5rem;background:linear-gradient(180deg,#2a0b14,#1a060d);border:1px solid rgba(232,194,106,.55);box-shadow:inset 0 0 40px rgba(0,0,0,.5),0 0 28px rgba(179,18,43,.28)}
.ltag{margin:0 0 .4rem;font-size:.7rem;font-weight:700;letter-spacing:.3em;text-transform:uppercase;color:#ff9ec0}
.ldate{margin:0;font-family:var(--font-display);font-size:1.05rem;letter-spacing:.05em;color:var(--gold)}
.ltitle{margin:.35rem 0 1.1rem;font-size:1.55rem;font-weight:600;line-height:1.25;color:#fff3ec;text-wrap:balance}
.lp{margin:0 0 1rem;font-size:1.12rem;font-weight:300;line-height:1.8;color:rgba(246,235,221,.94);white-space:pre-line;overflow-wrap:anywhere}
.lvoice{display:block;width:100%;margin:0 0 1.2rem;height:46px;border-radius:3px;color-scheme:dark}
.lvoicelabel{margin:0 0 .5rem;font-size:.72rem;font-weight:700;letter-spacing:.26em;text-transform:uppercase;color:#ff9ec0}
.lcap{min-height:3.2em;margin:-.6rem 0 1.2rem;padding:.7rem .9rem;border-radius:3px;background:rgba(0,0,0,.35);color:#fff;text-align:center;font-size:1rem;line-height:1.5;display:none}
.lcap.on{display:block}
.seal{width:46px;height:46px;margin:.6rem 0 0 auto;border-radius:50%;display:grid;place-items:center;color:#ffd6e8;font-size:1.2rem;background:radial-gradient(circle at 35% 30%,#ff6b7d,#b3122b 60%,#6d0a1a);box-shadow:0 0 14px rgba(255,61,79,.55)}
.old{width:100%;max-width:560px;margin:.8rem auto 0;text-align:left;border:1px solid rgba(232,194,106,.35);background:rgba(14,3,7,.9)}
.old summary{cursor:pointer;padding:.95rem 1.1rem;font-weight:600;letter-spacing:.08em;color:var(--bone);list-style-position:inside}
.old summary:focus-visible{outline:3px solid #fff;outline-offset:2px}
.old .letter{margin:0;border:0;box-shadow:none;max-width:none;border-top:1px solid rgba(232,194,106,.25)}
.older-label{margin:1.6rem 0 0}
.lart{position:relative;width:100%;max-width:420px;margin:0 auto 1.2rem;border:1px solid rgba(232,194,106,.4);box-shadow:0 0 24px rgba(179,18,43,.35)}
.lart img{display:block;width:100%;height:auto}
.lhot{position:absolute;left:56.5%;top:63%;width:33%;height:16.5%;padding:0;border:0;border-radius:6px;background:transparent;cursor:default;-webkit-tap-highlight-color:transparent}
.lhot:focus-visible{outline:3px solid #fff;outline-offset:2px}
.lhot.gone{display:none}
@keyframes hotpulse{0%,100%{box-shadow:0 0 0 2px rgba(255,214,232,.3)}50%{box-shadow:0 0 20px 5px rgba(255,214,232,.8),0 0 0 2px rgba(255,214,232,.95)}}
.lhint{margin:0 0 1.2rem;text-align:center;font-size:.72rem;font-weight:700;letter-spacing:.26em;text-transform:uppercase;color:#ff9ec0}
.lcontent.open{animation:enter .6s cubic-bezier(.2,.8,.2,1) both}
.lphotos{display:grid;gap:1rem;margin:1.4rem 0 1rem}
.lphotos img{display:block;width:100%;height:auto;border:1px solid rgba(232,194,106,.45);box-shadow:0 0 22px rgba(179,18,43,.3)}
.mute{position:fixed;z-index:5;right:max(12px,env(safe-area-inset-right,0px));bottom:calc(12px + env(safe-area-inset-bottom,0px));font:700 .68rem/1 var(--font-body);letter-spacing:.2em;text-transform:uppercase;color:var(--bone);background:rgba(10,4,7,.85);border:1px solid var(--gold);padding:.75rem .9rem;cursor:pointer}
.mute:focus-visible{outline:3px solid #fff;outline-offset:2px}
@media (max-width:420px){.tab{padding:.9rem .9rem;letter-spacing:.18em}}
.deck{position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:center;gap:1.8rem;margin:0 0 1.3rem}
.vinyl{width:112px;height:112px;border-radius:50%;display:grid;place-items:center;background:repeating-radial-gradient(circle,#1a070d 0 2px,#0a0407 2px 4px);border:2px solid rgba(232,194,106,.65);box-shadow:0 0 28px rgba(255,61,79,.5),inset 0 0 18px rgba(0,0,0,.8);animation:spin 5s linear infinite}
.vinyl i{display:block;width:38px;height:38px;border-radius:50%;background:radial-gradient(circle,#0a0407 0 4px,var(--ember) 5px,var(--blood));border:2px solid var(--gold)}
.eq{display:flex;align-items:flex-end;gap:5px;height:76px}
.eq span{width:7px;height:100%;transform-origin:bottom;background:linear-gradient(180deg,var(--gold),var(--ember));box-shadow:0 0 8px rgba(255,61,79,.6);animation:eq 1s ease-in-out infinite}
.eq span:nth-child(2n){animation-duration:.75s;animation-delay:-.3s}
.eq span:nth-child(3n){animation-duration:1.25s;animation-delay:-.6s}
.eq span:nth-child(5n){animation-duration:.9s;animation-delay:-.2s}
@keyframes eq{0%,100%{transform:scaleY(.18)}50%{transform:scaleY(1)}}
.spot{position:relative;z-index:1;background:#121212;border:2px solid var(--gold);border-radius:2px;box-shadow:0 0 36px rgba(179,18,43,.5),inset 0 0 30px rgba(0,0,0,.8)}
.spot iframe{display:block;width:100%;border:0}
.btn:disabled{opacity:.4;cursor:default}
.pager{position:relative;z-index:1;display:flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:.8rem;margin:.2rem 0 0}
.pager .btn{padding:.8rem 1.2rem;font-size:.78rem}
.pcount{font-size:.75rem;font-weight:700;letter-spacing:.22em;text-transform:uppercase;color:var(--gold)}
.lholder{position:relative;z-index:1;width:100%}
.chips{position:relative;z-index:1;display:flex;flex-wrap:wrap;justify-content:center;gap:.5rem;margin-top:1.5rem;max-width:560px}
.chip{min-width:2.5rem;height:2.5rem;padding:0 .6rem;cursor:pointer;font:700 .85rem/1 var(--font-body);color:var(--bone);background:rgba(10,4,7,.7);border:1px solid rgba(232,194,106,.55);border-radius:2px;transition:background .2s,box-shadow .2s,transform .2s}
.chip:hover{background:rgba(232,194,106,.16);transform:translateY(-2px)}
.chip:focus-visible{outline:3px solid #fff;outline-offset:2px}
.chip[aria-current="true"]{background:linear-gradient(180deg,var(--ember),var(--blood));border-color:var(--gold);box-shadow:0 0 14px rgba(255,61,79,.55)}
.lnum{margin:.1rem 0 .2rem;font-family:var(--font-display);font-weight:400;font-size:clamp(1.7rem,7vw,2.4rem);line-height:1.1;color:#ffe9ee;text-shadow:0 0 6px #ff6b7d,0 0 22px var(--ember)}
.letter.flip{animation:enter .45s cubic-bezier(.2,.8,.2,1) both}
.tab[aria-pressed="true"]{background:linear-gradient(180deg,var(--ember),var(--blood));border-color:var(--gold);box-shadow:0 0 20px rgba(255,61,79,.55)}
.picker{position:relative;z-index:1;display:flex;flex-wrap:wrap;justify-content:center;gap:.6rem;margin:0 0 1.2rem}
.game-box[data-g="fruit"]{aspect-ratio:5/7;max-width:440px;margin-inline:auto}
.game-box[data-g="froyo"]{aspect-ratio:3/4;max-width:560px;margin-inline:auto}
.game-box[data-g="wings"]{aspect-ratio:3/5;max-width:560px;margin-inline:auto}
.game-box[data-g="beat"]{aspect-ratio:16/10;max-width:960px;margin-inline:auto}
.game-box[data-g="math"]{aspect-ratio:3/4.7;max-width:620px;margin-inline:auto}
.np{position:relative;z-index:1;display:flex;align-items:center;justify-content:center;gap:1.4rem;flex-wrap:wrap;margin:.3rem 0 1.3rem}
.sleeve{--cov:min(200px,52vw);position:relative;width:var(--cov);height:var(--cov);flex:none;margin-right:calc(var(--cov)*.3)}
.sleeve .vinyl{position:absolute;inset:0;width:100%;height:100%;transform:translateX(32%);z-index:0}
.sleeve .vinyl i{width:30%;height:30%}
.sleeve .cover,.sleeve .ph{position:absolute;inset:0;width:100%;height:100%;z-index:1;border:2px solid var(--gold);box-shadow:0 0 30px rgba(255,61,79,.5),0 10px 30px rgba(0,0,0,.6);background:linear-gradient(135deg,#3d0b18,#12040a);object-fit:cover}
.sleeve .ph{display:none;place-items:center;font-size:3.4rem;color:var(--gold)}
.sleeve.noimg .cover{display:none}
.sleeve.noimg .ph{display:grid}
.npinfo{display:flex;flex-direction:column;align-items:center;gap:.55rem;text-align:center;min-width:0;max-width:300px}
.npinfo .count{max-width:26ch}
.nptitle{margin:0;font-family:var(--font-display);font-weight:400;font-size:clamp(1.7rem,7vw,2.5rem);line-height:1.1;color:#ffe9ee;text-shadow:0 0 6px #ff6b7d,0 0 22px var(--ember);overflow-wrap:anywhere}
.npartist{margin:0;font-size:1.02rem;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:var(--gold)}
.whole{position:relative;z-index:1;width:100%;margin-top:1.1rem;text-align:left;border:1px solid rgba(232,194,106,.4);background:rgba(14,3,7,.7)}
.whole summary{cursor:pointer;padding:.95rem 1.1rem;font-weight:700;letter-spacing:.14em;text-transform:uppercase;font-size:.78rem;color:var(--bone)}
.whole summary:focus-visible{outline:3px solid #fff;outline-offset:2px}
.whole .spot{margin:0 .8rem .8rem}
.yt-audio{position:absolute;width:1px;height:1px;overflow:hidden;opacity:0;pointer-events:none;left:-9999px;top:-9999px}
/* letters password gate */
.gate{position:relative;z-index:1;display:flex;flex-direction:column;align-items:center;gap:1rem;padding:.5rem 0 1rem}
.gate input{width:100%;max-width:320px;padding:1rem 1.1rem;text-align:center;font:600 1rem var(--font-body);letter-spacing:.12em;color:var(--bone);background:rgba(10,4,7,.8);border:2px solid var(--gold);border-radius:2px}
.gate input:focus-visible{outline:3px solid #fff;outline-offset:3px}
@media (max-width:420px){.btn{padding:1rem 1.8rem}.frame{padding-inline:.9rem}}
@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}.sadline,.sad-actions{opacity:1}}
html{color-scheme:dark}
[hidden]{display:none!important}
img{max-width:100%}
</style>
</head>
<body>

<div class="fx" aria-hidden="true">
  <div class="rays"></div>
  <svg class="skyline" viewBox="0 0 1200 220" preserveAspectRatio="xMidYMax slice">
    <g fill="#12040a" stroke="rgba(232,194,106,.3)" stroke-width="1.5">
      <path d="M20 220V150h40V120h24V150h36V220z"/>
      <path d="M140 220V70l24-34 24 34v150z"/>
      <path d="M164 36V8"/>
      <path d="M230 220V130h28V100h44V130h28V220z"/>
      <path d="M350 220V90h14V60h22V40h12V60h22V90h14V220z"/>
      <path d="M470 220V140h50V110h30V140h50V220z"/>
      <path d="M610 220V80l30-40 30 40v140z"/>
      <path d="M640 40V10"/>
      <path d="M700 220V120h36V90h28V60h20V90h28V120h36V220z"/>
      <path d="M860 220V100h18V70h26V50h10V70h26V100h18V220z"/>
      <path d="M990 220V140h44V110h30V140h44V220z"/>
      <path d="M1120 220V90l26-36 26 36v130z"/>
    </g>
    <g fill="#e8c26a">
      <rect class="tw" x="48" y="165" width="6" height="10"/>
      <rect class="tw" x="156" y="110" width="6" height="10" style="animation-delay:-1s"/>
      <rect class="tw" x="244" y="145" width="6" height="10" style="animation-delay:-2s"/>
      <rect class="tw" x="376" y="105" width="6" height="10" style="animation-delay:-.5s"/>
      <rect class="tw" x="380" y="150" width="6" height="10" style="animation-delay:-2.4s"/>
      <rect class="tw" x="500" y="160" width="6" height="10" style="animation-delay:-1.5s"/>
      <rect class="tw" x="634" y="110" width="6" height="10" style="animation-delay:-.2s"/>
      <rect class="tw" x="725" y="140" width="6" height="10" style="animation-delay:-2.8s"/>
      <rect class="tw" x="890" y="120" width="6" height="10" style="animation-delay:-1.2s"/>
      <rect class="tw" x="1015" y="160" width="6" height="10" style="animation-delay:-2.2s"/>
      <rect class="tw" x="1142" y="120" width="6" height="10" style="animation-delay:-.8s"/>
    </g>
  </svg>
  <canvas id="embers"></canvas>
</div>

<main class="wrap">

<header class="mast">
  <div class="sign">Hazbin Hotel · Now checking in</div>
  <p class="eyebrow">A hellish inquiry for</p>
  <h1 class="name">Gianna</h1>
  <div class="rule" aria-hidden="true"><i></i></div>
</header>

<nav class="tabs" role="tablist" aria-label="Sections">
  <button class="tab" role="tab" id="t-quiz" aria-controls="p-quiz" aria-selected="true" data-go="quiz" type="button">Questions</button>
  <button class="tab" role="tab" id="t-trivia" aria-controls="p-trivia" aria-selected="false" data-go="trivia" type="button">Trivia</button>
  <button class="tab" role="tab" id="t-game" aria-controls="p-game" aria-selected="false" data-go="game" type="button">Minigame</button>
  <button class="tab" role="tab" id="t-playlist" aria-controls="p-playlist" aria-selected="false" data-go="playlist" type="button">Playlist</button>
  <button class="tab" role="tab" id="t-letters" aria-controls="p-letters" aria-selected="false" data-go="letters" type="button">Letters</button>
</nav>

<section class="panel in" id="p-quiz" role="tabpanel" aria-labelledby="t-quiz">
<div class="frame" id="frame">
  <div class="bulbs" aria-hidden="true"></div>
  <div class="hearts" id="hearts" aria-hidden="true"></div>

  <div class="tv vox-photo-tv" data-mood="happy" aria-label="Vox from Hazbin Hotel">
    <div class="vox-photo-screen">
      <img class="vox-photo vox-normal vox-normal-1" src="https://www.thepopverse.com/_next/image?q=75&url=https%3A%2F%2Fmedia.thepopverse.com%2Fmedia%2Fvox-hazbin-hotel-2n2dbnf2zyce5iip5sphzlucwq.jpg&w=1280" alt="Vox from Hazbin Hotel" loading="eager">
      <img class="vox-photo vox-normal vox-normal-2" src="https://statico.soapcentral.com/editor/2025/12/f7e71-17648389684727.jpg" alt="Vox from Hazbin Hotel" loading="lazy">
      <img class="vox-photo vox-normal vox-normal-3" src="https://sp-ao.shortpixel.ai/client/to_auto%2Cq_glossy%2Cret_img%2Cw_1024%2Ch_556/https%3A/www.novagulp.it/wp-content/uploads/2024/02/Hazbin-Hotel-Top-10-Personaggi-Voxsting-how-vox-doesnt-have-a-static-voice-v0-kc7oz3v3jk6c1-1024x556.webp" alt="Vox from Hazbin Hotel" loading="lazy">
      <img class="vox-photo vox-angry" src="https://pbs.twimg.com/media/G6G5h85XoAAP248.jpg" alt="Angry Vox from Hazbin Hotel" loading="lazy">
      <div class="vox-scanlines" aria-hidden="true"></div>
      <div class="vox-glitch" aria-hidden="true"></div>
    </div>
  </div>

  <div class="progress" id="progress" aria-hidden="true">
    <span class="pip done"></span><span class="pip"></span><span class="pip"></span>
  </div>

  <section class="screen in" id="q1">
    <p class="count">Question 1 of 3</p>
    <h2 class="q">Will you be Jaden's, and Jaden's only?</h2>
    <div class="answers" id="ans1">
      <button class="btn yes" id="yes1" type="button">Yes</button>
      <button class="btn no dodger" id="no1" type="button">No</button>
    </div>
    <p class="quip" id="quip1" aria-live="polite"></p>
  </section>

  <section class="screen" id="q2" hidden>
    <p class="count">Question 2 of 3</p>
    <h2 class="q">Will you ever consider dropping him for a dweeb like paddle kid?</h2>
    <div class="answers">
      <button class="btn yes" id="yes2" type="button">Yes</button>
      <button class="btn no" id="no2" type="button">No</button>
    </div>
  </section>

  <section class="screen" id="q3" hidden>
    <p class="count">Question 3 of 3</p>
    <h2 class="q">Do you enjoy the website?</h2>
    <div class="answers">
      <button class="btn yes" id="yes3" type="button">Yes</button>
      <button class="btn no" id="no3" type="button">No</button>
    </div>
  </section>

  <section class="screen" id="wrong" hidden>
    <h2 class="glitch" data-text="Wrong answer">Wrong answer</h2>
    <p class="sub">Paddle kid? Absolutely not. Vox is offended.</p>
    <div class="btnrow">
      <button class="btn yes" id="retry2" type="button">Take it back</button>
      <a class="btn no" id="punish" target="_blank" rel="noopener" hidden>Face your punishment</a>
    </div>
  </section>

  <section class="screen" id="sad" hidden>
    <h2 class="sadline">Go fuck yourself.</h2>
    <div class="sad-actions btnrow">
      <a class="btn yes" id="sadsong" href="https://www.youtube.com/watch?v=aljv1mbIYBQ" target="_blank" rel="noopener">Play this song</a>
      <button class="btn no" id="retry3" type="button">I take it back</button>
    </div>
  </section>

  <section class="screen" id="love" hidden>
    <h2 class="loveline">I love you</h2>
    <p class="sub">Happily ever after, right here in Hell.</p>
    <div class="btnrow">
      <a class="btn yes" id="song" href="https://www.youtube.com/watch?v=0BEt1xCSBG0" target="_blank" rel="noopener">Play our song</a>
      <button class="btn no" id="restart" type="button">Start over</button>
    </div>
  </section>
</div>
</section>

<!-- TRIVIA -->
<section class="panel" id="p-trivia" role="tabpanel" aria-labelledby="t-trivia" hidden>
  <div class="frame">
    <div class="bulbs" aria-hidden="true"></div>
    <div class="hd">
      <p class="count">Pop quiz from the lowest circle</p>
      <h2 class="sec-title">Hazbin Trivia</h2>
    </div>
    <div class="trivia" id="tplay">
      <p class="count" id="tcount"></p>
      <h3 class="q" id="tq" style="max-width:30ch"></h3>
      <div class="opts" id="topts"></div>
      <p class="quip" id="tmsg" aria-live="polite"></p>
      <button class="btn yes" id="tnext" type="button" hidden>Next question</button>
    </div>
    <div class="trivia" id="tdone" hidden>
      <p class="count">Round complete</p>
      <p class="bignum" id="tscore"></p>
      <p class="sub" id="tverdict"></p>
      <p class="count" id="tfresh"></p>
      <button class="btn yes" id="tagain" type="button">New round</button>
    </div>
  </div>
</section>

<!-- MINIGAME -->
<section class="panel" id="p-game" role="tabpanel" aria-labelledby="t-game" hidden>
  <div class="frame">
    <div class="bulbs" aria-hidden="true"></div>
    <div class="hd">
      <p class="count">Minigames</p>
      <h2 class="banner">For my beautiful girlfriend</h2>
    </div>
    <div class="picker" role="group" aria-label="Choose a game">
      <button class="tab" type="button" data-game="game" aria-pressed="true">Among Us</button>
      <button class="tab" type="button" data-game="fruit" aria-pressed="false">Fruit Merge</button>
      <button class="tab" type="button" data-game="froyo" aria-pressed="false">Pinkberry</button>
      <button class="tab" type="button" data-game="wings" aria-pressed="false">Wingstop</button>
      <button class="tab" type="button" data-game="beat" aria-pressed="false">Hellbeat</button>
      <button class="tab" type="button" data-game="math" aria-pressed="false">Tile Quest</button>
    </div>
    <div class="game-box" id="gbox" data-g="game">
      <iframe id="gframe" title="Minigame" allow="fullscreen; autoplay; gamepad" sandbox="allow-scripts allow-same-origin allow-pointer-lock allow-popups"></iframe>
    </div>
    <p class="sub" id="ghelp" style="margin:1rem auto 0"></p>
    <div class="btnrow">
      <a class="btn no" id="gfull" href="game.html" target="_blank" rel="noopener">Open full screen</a>
    </div>
  </div>
</section>

<!-- PLAYLIST -->
<section class="panel" id="p-playlist" role="tabpanel" aria-labelledby="t-playlist" hidden>
  <div class="frame">
    <div class="bulbs" aria-hidden="true"></div>
    <div class="hd">
      <p class="count">Song of the day</p>
      <h2 class="sec-title">Our Playlist</h2>
    </div>
    <div class="np">
      <div class="sleeve noimg" id="sleeve">
        <div class="vinyl" aria-hidden="true"><i></i></div>
        <img class="cover" id="npCover" alt="Album cover" referrerpolicy="no-referrer">
        <div class="ph" aria-hidden="true">&hearts;</div>
      </div>
      <div class="npinfo">
        <p class="count" id="npDate"></p>
        <h3 class="nptitle" id="npTitle"></h3>
        <p class="npartist" id="npArtist"></p>
        <div class="eq" aria-hidden="true"><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span></div>
      </div>
    </div>
    <div class="spot">
      <iframe id="dayframe" title="Song of the day" height="152" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"></iframe>
    </div>
    <p class="sub" style="margin:1rem auto 0">A new song from our playlist every day. Press play on the player above.</p>
    <details class="whole" id="whole">
      <summary>See the whole playlist</summary>
      <div class="spot">
        <iframe id="sframe" title="Spotify playlist" height="352" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"></iframe>
      </div>
    </details>
    <div class="btnrow">
      <a class="btn yes" href="https://open.spotify.com/playlist/5IOzTclBsEQHC4DDKp0zPN" target="_blank" rel="noopener">Open in Spotify</a>
    </div>
  </div>
</section>

<!-- LETTERS (password gated) -->
<section class="panel" id="p-letters" role="tabpanel" aria-labelledby="t-letters" hidden>
  <div class="frame">
    <div class="bulbs" aria-hidden="true"></div>
    <div class="hearts" id="lhearts" aria-hidden="true"></div>
    <div class="hd">
      <p class="count" id="lcount">From me to you</p>
      <h2 class="sec-title">Letters</h2>
    </div>
    <div class="gate" id="lgate">
      <p class="sub">These letters are for my Gia's eyes only.</p>
      <input id="lpass" type="password" placeholder="Password" autocomplete="off" autocapitalize="off" aria-label="Password">
      <button class="btn yes" id="lgo" type="button">Unlock</button>
      <p class="quip" id="lerr" aria-live="polite"></p>
    </div>
    <div class="letters" id="letters" hidden></div>
  </div>
</section>

<!-- VENT (secret: tap the diamond under her name 5 times, or visit #vent) -->
<section class="panel" id="p-vent" role="tabpanel" aria-label="Vent" hidden>
  <div class="frame vent-wrap">
    <div class="bulbs" aria-hidden="true"></div>
    <div class="hd">
      <p class="count">You found it</p>
      <h2 class="sec-title">Vent</h2>
      <p class="sub">The stuff I don't always say out loud.</p>
    </div>
    <div class="letters" id="vents"></div>
    <div class="btnrow">
      <button class="btn no" id="ventback" type="button">Back to the hotel</button>
    </div>
  </div>
</section>

<div class="carpet" aria-hidden="true"></div>
<p class="foot">Made in the lowest circle, with love</p>

</main>

<button class="mute" id="mute" type="button" aria-pressed="false">Music off</button>

<div class="yt-audio" aria-hidden="true">
  <div id="bgMusic"></div>
  <div id="yesWrap"><div id="yesMusic"></div></div>
</div>

<script>
(function () {
  var v = Date.now();
  document.write('<script src="letters.js?v=' + v + '"><\/script>');
  document.write('<script src="vent.js?v=' + v + '"><\/script>');
  document.write('<script src="songs.js?v=' + v + '"><\/script>');
})();
</script>
<script src="https://www.youtube.com/iframe_api"></script>

<script>
(function () {

  var WRONG_LINK = "";

  var $ = function (s) { return document.querySelector(s); };
  var tv = $(".vox-photo-tv");
  var frame = $("#frame");
  var progress = $("#progress");
  var pips = Array.prototype.slice.call(document.querySelectorAll(".pip"));
  var order = ["q1", "q2", "q3"];
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (WRONG_LINK) {
    var punishment = $("#punish");
    punishment.href = WRONG_LINK;
    punishment.hidden = false;
  }

  /* ---------- YouTube music (only the two songs coded below) ---------- */

  var BG_ID = "PMfvWTS6PXc";
  var YES_ID = "0BEt1xCSBG0";
  var bgPlayer = null, yesPlayer = null, ytReady = false, musicOn = false, userMuted = false;
  var curTab = "quiz";
  var tapped = false;

  window.onYouTubeIframeAPIReady = function () {
    bgPlayer = new YT.Player("bgMusic", {
      width: "1", height: "1", videoId: BG_ID,
      playerVars: {
        autoplay: 1, controls: 0, loop: 1, playlist: BG_ID, playsinline: 1,
        rel: 0, fs: 0, disablekb: 1, iv_load_policy: 3, modestbranding: 1
      },
      events: {
        onReady: function (event) {
          ytReady = true;
          event.target.mute();
          event.target.playVideo();
          if (musicOn && curTab !== "playlist") { event.target.unMute(); }
        },
        onStateChange: function (event) {
          /* when the song ends, replay the same song and never anything else */
          if (event.data === 0) {
            event.target.seekTo(0, true);
            if (musicOn) { event.target.playVideo(); }
          }
        },
        onError: function () { /* stay silent instead of playing something else */ }
      }
    });
  };

  function unlockBackgroundMusic(force) {
    if (userMuted) { return; }
    if (curTab === "playlist" && force !== true) { return; }
    musicOn = true;
    paintMusic();
    if (!bgPlayer || !ytReady) { return; }
    bgPlayer.playVideo();
    bgPlayer.unMute();
  }

  function muteBackgroundMusic() {
    musicOn = false;
    paintMusic();
    if (!bgPlayer || !ytReady) { return; }
    bgPlayer.mute();
  }

  function playYesSong() {
    if (!window.YT || !YT.Player) { return; }
    if (yesPlayer) { try { yesPlayer.destroy(); } catch (e) {} yesPlayer = null; }
    resetYesHolder();
    yesPlayer = new YT.Player("yesMusic", {
      width: "1", height: "1", videoId: YES_ID,
      playerVars: {
        autoplay: 1, controls: 0, playsinline: 1,
        rel: 0, fs: 0, disablekb: 1, iv_load_policy: 3, modestbranding: 1
      },
      events: {
        onReady: function (event) {
          event.target.unMute();
          event.target.setVolume(100);
          event.target.playVideo();
        },
        onStateChange: function (event) {
          /* when the song ends, remove the player so nothing else can start */
          if (event.data === 0) { setTimeout(stopYesSong, 50); }
        },
        onError: function () { stopYesSong(); }
      }
    });
  }

  function stopYesSong() {
    if (yesPlayer) { try { yesPlayer.destroy(); } catch (e) {} yesPlayer = null; }
    resetYesHolder();
  }

  var WHOLE_URL = "https://open.spotify.com/embed/playlist/5IOzTclBsEQHC4DDKp0zPN?utm_source=generator&theme=0";

  function stopSpotify() {
    var df = $("#dayframe"), sf = $("#sframe");
    if (df.getAttribute("src") && df.getAttribute("src") !== "about:blank") { df.setAttribute("src", "about:blank"); }
    if (sf.getAttribute("src") && sf.getAttribute("src") !== "about:blank") { sf.setAttribute("src", "about:blank"); }
    $("#whole").open = false;
  }

  /* ---------- UI sounds ---------- */

  var ac;
  function ctx() {
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)();
      return ac;
    } catch (e) { return null; }
  }

  function tone(type, f0, f1, dur, vol, delay) {
    var c = ctx();
    if (!c) { return; }
    var t = c.currentTime + (delay || 0);
    var o = c.createOscillator();
    var g = c.createGain();
    o.type = type;
    o.frequency.setValueAtTime(f0, t);
    o.frequency.linearRampToValueAtTime(f1, t + dur);
    g.gain.setValueAtTime(vol, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    o.connect(g);
    g.connect(c.destination);
    o.start(t);
    o.stop(t + dur);
  }

  function buzz() { tone("sawtooth", 120, 62, 0.6, 0.16); }
  function chime() {
    tone("sine", 660, 660, 0.5, 0.14);
    tone("sine", 880, 880, 0.6, 0.14, 0.14);
    tone("sine", 1175, 1175, 0.8, 0.12, 0.28);
  }
  function sob() { tone("triangle", 330, 220, 0.7, 0.12); }

  /* ---------- Hearts ---------- */

  function spawnHearts(box) {
    box.innerHTML = "";
    if (reduce) { return; }
    for (var i = 0; i < 22; i++) {
      var s = document.createElement("span");
      s.textContent = "♥︎";
      s.style.left = (Math.random() * 94 + 2) + "%";
      s.style.setProperty("--s", (Math.random() * 1.6 + 1) + "rem");
      s.style.setProperty("--d", (Math.random() * 3 + 3.5) + "s");
      s.style.setProperty("--t", (Math.random() * 3) + "s");
      s.style.setProperty("--r", (Math.random() * 50 - 25) + "deg");
      box.appendChild(s);
    }
  }
  function hearts() { spawnHearts($("#hearts")); }

  /* ---------- Screen changes ---------- */

  function go(id, mood) {
    unlockBackgroundMusic();

    Array.prototype.forEach.call(document.querySelectorAll(".screen"), function (s) {
      var on = s.id === id;
      s.hidden = !on;
      s.classList.toggle("in", on);
    });

    tv.setAttribute("data-mood", mood);

    var i = order.indexOf(id);
    progress.hidden = i < 0;
    pips.forEach(function (p, n) { p.classList.toggle("done", i >= 0 && n <= i); });

    $("#hearts").innerHTML = "";

    if (id === "wrong") {
      buzz();
      frame.classList.remove("shake");
      void frame.offsetWidth;
      frame.classList.add("shake");
    }

    if (id === "love") {
      muteBackgroundMusic();
      chime();
      hearts();
      resetYesHolder();
      playYesSong();
    }

    if (id === "sad") {
      muteBackgroundMusic();
      sob();
    }
  }

  $("#yes1").addEventListener("click", function () { go("q2", "smug"); });
  $("#yes2").addEventListener("click", function () { go("wrong", "angry"); });
  $("#no2").addEventListener("click", function () { go("q3", "happy"); });
  $("#yes3").addEventListener("click", function () { go("love", "love"); });
  $("#no3").addEventListener("click", function () { go("sad", "sad"); });
  $("#retry2").addEventListener("click", function () { go("q2", "smug"); });
  $("#retry3").addEventListener("click", function () { go("q3", "happy"); });
  $("#restart").addEventListener("click", function () { go("q1", "happy"); });

  /* ---------- Runaway NO button ---------- */

  var no = $("#no1"), ans = $("#ans1"), quip = $("#quip1");
  var quips = ["Nice try.", "Not an option.", "It's scared of you.", "Just press Yes already.", "The button has left the building.", "Wrong answer, try the other one."];
  var cx = 0, cy = 0, qi = 0;

  function dodge() {
    var a = ans.getBoundingClientRect();
    var b = no.getBoundingClientRect();
    var baseL = b.left - cx;
    var baseT = b.top - cy;
    var maxX = Math.max(0, a.width - b.width);
    var maxY = Math.max(0, a.height - b.height);
    var nx = cx, ny = cy, tries = 0, tx, ty;

    do {
      tx = a.left + Math.random() * maxX;
      ty = a.top + Math.random() * maxY;
      nx = tx - baseL;
      ny = ty - baseT;
      tries++;
    } while (tries < 8 && Math.hypot(nx - cx, ny - cy) < 90);

    cx = nx;
    cy = ny;
    no.style.transform = "translate(" + cx + "px," + cy + "px)";
    quip.textContent = quips[qi++ % quips.length];
  }

  no.addEventListener("pointerenter", function (e) { if (e.pointerType === "mouse") { dodge(); } });
  no.addEventListener("pointerdown", function (e) { e.preventDefault(); dodge(); });
  no.addEventListener("click", function (e) { e.preventDefault(); dodge(); });
  no.addEventListener("focus", dodge);

  /* ---------- Embers ---------- */

  if (!reduce) {
    var cv = $("#embers");
    var g = cv.getContext("2d");
    var W = 0, H = 0;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var ps = [];

    function size() {
      W = cv.clientWidth;
      H = cv.clientHeight;
      cv.width = W * dpr;
      cv.height = H * dpr;
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function spawn(initial) {
      return {
        x: Math.random() * W,
        y: initial ? Math.random() * H : H + 10,
        r: Math.random() * 2.2 + .6,
        v: Math.random() * .7 + .25,
        sw: Math.random() * 2 + 1,
        ph: Math.random() * 6.28,
        c: Math.random() < .35 ? "232,194,106" : "255,70,90",
        a: Math.random() * .5 + .25
      };
    }

    size();
    for (var k = 0; k < 55; k++) { ps.push(spawn(true)); }
    window.addEventListener("resize", size);

    (function loop(t) {
      g.clearRect(0, 0, W, H);
      for (var n = 0; n < ps.length; n++) {
        var p = ps[n];
        p.y -= p.v;
        p.x += Math.sin(t / 900 + p.ph) * .35;
        if (p.y < -10) { ps[n] = spawn(false); }
        var fade = Math.min(1, p.y / (H * .5));
        g.beginPath();
        g.arc(p.x, p.y, p.r, 0, 6.283);
        g.fillStyle = "rgba(" + p.c + "," + (p.a * Math.max(.15, fade)) + ")";
        g.shadowColor = "rgba(" + p.c + ",.9)";
        g.shadowBlur = 8;
        g.fill();
      }
      requestAnimationFrame(loop);
    })(0);
  }

  /* ---------- Music button ---------- */

  var muteBtn = $("#mute");

  function paintMusic() {
    if (!muteBtn) { return; }
    muteBtn.textContent = musicOn ? "Music on" : "Music off";
    muteBtn.setAttribute("aria-pressed", musicOn ? "true" : "false");
  }

  function resetYesHolder() {
    $("#yesWrap").innerHTML = '<div id="yesMusic"></div>';
  }

  muteBtn.addEventListener("click", function () {
    if (musicOn) { userMuted = true; muteBackgroundMusic(); }
    else { userMuted = false; unlockBackgroundMusic(true); }
  });

  function firstTap() {
    tapped = true;
    document.removeEventListener("pointerdown", firstTap);
    unlockBackgroundMusic();
  }
  document.addEventListener("pointerdown", firstTap);

  $("#restart").addEventListener("click", function () {
    stopYesSong();
  });
  paintMusic();

  /* ---------- Tabs ---------- */

  var NAMES = ["quiz", "trivia", "game", "playlist", "letters", "vent"];

  function show(name) {
    if (NAMES.indexOf(name) < 0) { name = "quiz"; }
    NAMES.forEach(function (n) {
      var on = n === name, p = $("#p-" + n), t = $("#t-" + n);
      p.hidden = !on; p.classList.remove("in");
      if (t) { t.setAttribute("aria-selected", on ? "true" : "false"); }
    });
    var panel = $("#p-" + name);
    void panel.offsetWidth; panel.classList.add("in");

    curTab = name;

    /* stop anything that belongs to a tab we just left */
    if (name !== "quiz") { stopYesSong(); }
    if (name !== "game") {
      var gf = $("#gframe");
      if (gf.getAttribute("src") && gf.getAttribute("src") !== "about:blank") { gf.setAttribute("src", "about:blank"); }
    }
    if (name !== "playlist") { stopSpotify(); }

    if (name === "game") { pickGame(curGame); }

    if (name === "playlist") {
      var df = $("#dayframe");
      if (df.getAttribute("data-src") && df.getAttribute("src") !== df.getAttribute("data-src")) {
        df.setAttribute("src", df.getAttribute("data-src"));
      }
      muteBackgroundMusic();
    } else if (tapped && !userMuted && $("#love").hidden && $("#sad").hidden) {
      unlockBackgroundMusic();
    }

    if (name === "letters") { spawnHearts($("#lhearts")); } else { $("#lhearts").innerHTML = ""; }
    if (name === "vent") { window.scrollTo(0, 0); }
  }

  /* ---------- Secret vent page ---------- */

  (function setupVent() {
    var box = $("#vents");
    var V = (window.VENTS || []).slice().sort(function (a, b) { return String(b.date).localeCompare(String(a.date)); });
    if (!V.length) {
      var e = document.createElement("p"); e.className = "sub";
      e.textContent = "Nothing here yet.";
      box.appendChild(e);
    }
    V.forEach(function (l) {
      var w = document.createElement("article"); w.className = "letter";
      var g = document.createElement("p"); g.className = "ltag"; g.textContent = "Vent"; w.appendChild(g);
      var d = document.createElement("p"); d.className = "ldate"; d.textContent = fmt(l.date || ""); w.appendChild(d);
      if (l.title) { var t = document.createElement("p"); t.className = "ltitle"; t.textContent = l.title; w.appendChild(t); }
      String(l.body || "").split(/\n{2,}/).forEach(function (p) {
        if (!p.trim()) { return; }
        var el = document.createElement("p"); el.className = "lp"; el.textContent = p.trim(); w.appendChild(el);
      });
      var s = document.createElement("div"); s.className = "seal"; s.setAttribute("aria-hidden", "true"); s.textContent = "♥︎";
      w.appendChild(s);
      box.appendChild(w);
    });

    /* the way in: tap the little diamond under her name 5 times */
    var taps = 0, timer = null;
    $(".rule").addEventListener("click", function () {
      taps++;
      clearTimeout(timer);
      timer = setTimeout(function () { taps = 0; }, 1800);
      if (taps >= 5) { taps = 0; location.hash = "vent"; }
    });

    $("#ventback").addEventListener("click", function () { location.hash = "quiz"; });
  })();

  Array.prototype.forEach.call(document.querySelectorAll(".tab[data-go]"), function (t) {
    t.addEventListener("click", function () {
      var n = t.getAttribute("data-go");
      if (location.hash.slice(1) === n) { show(n); } else { location.hash = n; }
    });
  });
  window.addEventListener("hashchange", function () { show(location.hash.slice(1)); });

  /* ---------- Trivia ---------- */

  function shuffle(a) {
    a = a.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function buildBank() {
    var CAST = [
      ["Charlie Morningstar", "Erika Henningsen", "The princess of Hell who founded the Hazbin Hotel", null],
      ["Vaggie", "Stephanie Beatriz", "The hotel's manager and a former Exorcist angel", null],
      ["Angel Dust", "Blake Roman", "One of the hotel's patrons, a performer who is best friends with Cherri Bomb", "A spider"],
      ["Alastor", "Amir Talai", "An always-smiling overlord who speaks like an old-time radio host", "A deer"],
      ["Husk", "Keith David", "The hotel's bartender and a former overlord", "A cat"],
      ["Niffty", "Kimiko Glenn", "The hotel's maid, who is obsessed with cleaning", "A cyclops"],
      ["Lucifer", "Jeremy Jordan", "The King of Hell and Charlie's father", null],
      ["Sir Pentious", "Alex Brightman", "A hat-wearing inventor who builds war machines and has a snake-like body", null],
      ["Adam", "Alex Brightman", "The first human and the leader of the Exorcists", null],
      ["Lute", "Jessica Vosk", "The second-in-command of the Exorcists", null],
      ["Rosie", "Leslie Kritzer", "The owner of an emporium in Cannibal Town", null],
      ["Cherri Bomb", "Krystina Alabado", "An explosives-loving, one-eyed punk", null],
      ["Valentino", "Joel Perez", "A flashy overlord who owns a studio and is Angel Dust's abusive boss", "A moth"],
      ["Vox", "Christian Borle", "The CEO of VoxTek and a rival of Alastor", "A television"],
      ["Velvette", "Lilli Cooper", "The Vee who runs Hell's fashion industry", null],
      ["Emily", "Shoba Narayan", "A young seraphim who believes sinners can be redeemed", null],
      ["Sera", "Patina Miller", "The head seraphim of Heaven", null]
    ];
    var CNAMES = CAST.map(function (c) { return c[0]; });
    var ACTORS = [], count = {};
    CAST.forEach(function (c) { count[c[1]] = (count[c[1]] || 0) + 1; if (ACTORS.indexOf(c[1]) < 0) { ACTORS.push(c[1]); } });
    var KINDS = ["A spider", "A deer", "A cat", "A cyclops", "A snake", "A moth", "A television", "An owl", "A wolf", "A rabbit", "A bat", "A goat"];

    var bank = [], keys = {};
    function sample(list, n, not) {
      return shuffle(list.filter(function (x) { return not.indexOf(x) < 0; })).slice(0, n);
    }
    function add(q, a, wrong) {
      if (keys[q]) { return; }
      var w = [], used = {}; used[a] = 1;
      wrong.forEach(function (x) { if (!used[x]) { used[x] = 1; w.push(x); } });
      keys[q] = 1;
      bank.push({ q: q, a: a, w: w.slice(0, 3) });
    }

    CAST.forEach(function (c, i) {
      add("Who is this? " + c[2] + ".", c[0], sample(CNAMES, 3, [c[0]]));
      if (c[3]) { add("What kind of demon is " + c[0] + "?", c[3], sample(KINDS, 3, [c[3]])); }
      if (count[c[1]] === 1) {
        if (i % 2 === 0) { add("Who voices " + c[0] + " in the Prime Video series?", c[1], sample(ACTORS, 3, [c[1]])); }
        else { add("Which character does " + c[1] + " voice?", c[0], sample(CNAMES, 3, [c[0]])); }
      }
    });
    add("Alex Brightman voices Sir Pentious and which other character?", "Adam", ["Lute", "Lucifer", "Alastor"]);

    var FACTS = [
      ["Who created Hazbin Hotel?", "Vivienne Medrano", ["Alex Hirsch", "Lauren Faust", "Pendleton Ward"]],
      ["What is Charlie Morningstar's big goal?", "Redeem sinners so they can enter Heaven", ["Take over Hell", "Start a radio network", "Win a war with Heaven"]],
      ["Who is Charlie's mother?", "Lilith", ["Eve", "Rosie", "Velvette"]],
      ["Who is Charlie's girlfriend?", "Vaggie", ["Velvette", "Niffty", "Cherri Bomb"]],
      ["Which streaming service released the Hazbin Hotel series?", "Prime Video", ["Netflix", "Hulu", "Disney+"]],
      ["When did the Hazbin Hotel series premiere?", "January 2024", ["October 2023", "March 2024", "June 2022"]],
      ["How many episodes were in the first season?", "8", ["6", "10", "12"]],
      ["In what year did the Hazbin Hotel pilot first appear on YouTube?", "2019", ["2016", "2021", "2023"]],
      ["What is Alastor's nickname?", "The Radio Demon", ["The Static Prince", "The Smiling Sinner", "The Broadcast King"]],
      ["Who is Angel Dust's twin sister?", "Molly", ["Cherri Bomb", "Emily", "Sera"]],
      ["What are Vox, Valentino and Velvette known as together?", "The Vees", ["The Trio", "The Static Gang", "The Overlords of V"]],
      ["Which of these is NOT one of the Vees?", "Husk", ["Vox", "Valentino", "Velvette"]],
      ["What are Sir Pentious's loyal soldiers called?", "The Egg Boiz", ["The Snake Squad", "The Pentagram Guard", "The Hat Brigade"]],
      ["Who is famously obsessed with rubber ducks?", "Lucifer", ["Alastor", "Husk", "Adam"]],
      ["What is Heaven's yearly event to cull Hell's population called?", "The Extermination", ["The Harvest", "The Purge", "The Cleansing"]],
      ["What is Hell's main city called?", "Pentagram City", ["Sinner City", "Inferno Heights", "Lucifer's Landing"]],
      ["What are the humans who end up in Hell called?", "Sinners", ["Imps", "Seraphim", "Exorcists"]],
      ["Who owns Alastor's soul?", "Rosie", ["Vox", "Lucifer", "Valentino"]],
      ["Who did Husk sell his soul to?", "Alastor", ["Vox", "Lucifer", "Valentino"]],
      ["Who is Emily's older sister?", "Sera", ["Vaggie", "Lute", "Charlie"]],
      ["Who does Lute serve under?", "Adam", ["Sera", "Lucifer", "Emily"]],
      ["Who does Sir Pentious have feelings for?", "Cherri Bomb", ["Angel Dust", "Niffty", "Velvette"]],
      ["Which other animated series shares a universe with Hazbin Hotel?", "Helluva Boss", ["Invader Zim", "Gravity Falls", "The Owl House"]],
      ["In Helluva Boss, what does I.M.P. stand for?", "Immediate Murder Professionals", ["Infernal Mischief Pros", "Imps Making Profit", "Incredibly Mean People"]],
      ["Who founded I.M.P. in Helluva Boss?", "Blitzo", ["Moxxie", "Millie", "Stolas"]],
      ["In Helluva Boss, what kind of creature is Loona?", "A hellhound", ["An imp", "A moth", "A deer"]],
      ["In Helluva Boss, what kind of demon is Stolas?", "An owl", ["A raven", "A bat", "A snake"]],
      ["In Helluva Boss, who is Octavia's father?", "Stolas", ["Blitzo", "Moxxie", "Alastor"]],
      ["In Helluva Boss, who is Moxxie's wife?", "Millie", ["Loona", "Octavia", "Rosie"]]
    ];
    FACTS.forEach(function (f) { add(f[0], f[1], f[2]); });
    return bank;
  }

  function pickRound(all, seen, n) {
    seen = seen.filter(function (k) { return all.indexOf(k) > -1; });
    var pool = all.filter(function (k) { return seen.indexOf(k) < 0; });
    var take = shuffle(pool).slice(0, n);
    if (take.length < n) {
      var rest = all.filter(function (k) { return take.indexOf(k) < 0; });
      take = take.concat(shuffle(rest).slice(0, n - take.length));
      seen = take.slice();
    } else {
      seen = seen.concat(take);
    }
    return { take: take, seen: seen };
  }

  var BANK = buildBank(), BYKEY = {};
  BANK.forEach(function (q) { BYKEY[q.q] = q; });
  var ALLKEYS = BANK.map(function (q) { return q.q; });
  var ROUND = 8, seen = [], T = { qs: [], i: 0, score: 0, locked: false };
  try { seen = JSON.parse(localStorage.getItem("hh-seen2") || "[]"); } catch (e) { seen = []; }
  var praise = ["Correct.", "Devilishly good.", "Right again.", "Sharp."];

  function newRound() {
    var r = pickRound(ALLKEYS, seen, ROUND);
    seen = r.seen;
    try { localStorage.setItem("hh-seen2", JSON.stringify(seen)); } catch (e) {}
    T = { qs: r.take, i: 0, score: 0, locked: false };
    $("#tplay").hidden = false; $("#tdone").hidden = true;
    showQ();
  }

  function showQ() {
    var item = BYKEY[T.qs[T.i]];
    $("#tcount").textContent = "Question " + (T.i + 1) + " of " + ROUND + "  ·  Score " + T.score;
    $("#tq").textContent = item.q;
    var box = $("#topts"); box.innerHTML = "";
    shuffle([item.a].concat(item.w)).forEach(function (o) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "btn no opt"; b.textContent = o;
      b.addEventListener("click", function () { answer(b, o === item.a); });
      box.appendChild(b);
    });
    $("#tmsg").textContent = ""; $("#tnext").hidden = true; T.locked = false;
  }

  function answer(btn, ok) {
    if (T.locked) { return; }
    T.locked = true;
    var item = BYKEY[T.qs[T.i]];
    if (ok) { T.score++; }
    Array.prototype.forEach.call($("#topts").children, function (c) {
      c.disabled = true;
      if (c.textContent === item.a) { c.classList.add("correct"); }
    });
    if (!ok) { btn.classList.add("wrong"); }
    $("#tmsg").textContent = ok ? praise[Math.floor(Math.random() * praise.length)] : "Not quite.";
    $("#tcount").textContent = "Question " + (T.i + 1) + " of " + ROUND + "  ·  Score " + T.score;
    $("#tnext").textContent = T.i === ROUND - 1 ? "See results" : "Next question";
    $("#tnext").hidden = false;
    $("#tnext").focus();
    if (ok) { tone("sine", 880, 1175, 0.25, 0.1); } else { tone("sawtooth", 140, 90, 0.35, 0.1); }
  }

  $("#tnext").addEventListener("click", function () {
    if (T.i < ROUND - 1) { T.i++; showQ(); return; }
    $("#tplay").hidden = true; $("#tdone").hidden = false;
    $("#tscore").textContent = T.score + " / " + ROUND;
    var r = T.score / ROUND;
    $("#tverdict").textContent =
      r === 1 ? "Flawless. You could run the hotel." :
      r >= 0.75 ? "Hell's finest. Almost flawless." :
      r >= 0.5 ? "Not bad for a sinner." :
      "Back to rehabilitation with you.";
    var left = ALLKEYS.length - seen.length;
    $("#tfresh").textContent = left >= ROUND ? left + " fresh questions left before any repeat" : "The next round starts a fresh set";
  });
  $("#tagain").addEventListener("click", newRound);
  newRound();

  /* ---------- Letters ---------- */

  function fmt(d) {
    try {
      var dt = new Date(d + "T12:00:00");
      if (isNaN(dt.getTime())) { return d; }
      return dt.toLocaleDateString(undefined, { weekday: "long", year: "numeric", month: "long", day: "numeric" });
    } catch (e) { return d; }
  }

  function todayISO() {
    var n = new Date(), p = function (x) { return (x < 10 ? "0" : "") + x; };
    return n.getFullYear() + "-" + p(n.getMonth() + 1) + "-" + p(n.getDate());
  }

  function letterEl(l, num, tag, animate) {
    var w = document.createElement("article");
    w.className = "letter" + (animate ? " flip" : "");
    if (tag) { var g = document.createElement("p"); g.className = "ltag"; g.textContent = tag; w.appendChild(g); }
    var n = document.createElement("h3"); n.className = "lnum"; n.textContent = "Love Letter #" + num; w.appendChild(n);
    var d = document.createElement("p"); d.className = "ldate"; d.textContent = fmt(l.date || ""); w.appendChild(d);
    if (l.title) { var t = document.createElement("p"); t.className = "ltitle"; t.textContent = l.title; w.appendChild(t); }
    var locked = false, hot = null, hint = null;
    var host = document.createElement("div"); host.className = "lcontent";
    if (l.image) {
      var art = document.createElement("div"); art.className = "lart";
      var im = document.createElement("img"); im.src = l.image; im.alt = l.imageAlt || "A little drawing for you"; im.loading = "lazy";
      art.appendChild(im);
      w.appendChild(art);
      var key = "hh-open-" + (l.date || "");
      var wasOpen = false;
      try { wasOpen = localStorage.getItem(key) === "1"; } catch (e) {}
      locked = !!l.clickToOpen && !wasOpen;
      if (l.clickToOpen && !wasOpen) {
        hot = document.createElement("button"); hot.type = "button"; hot.className = "lhot";
        hot.setAttribute("aria-label", "Open the letter");
        art.appendChild(hot);
        hot.addEventListener("click", function () {
          hot.classList.add("gone");
          host.hidden = false; host.classList.add("open");
          try { localStorage.setItem(key, "1"); } catch (e) {}
          chime();
          setTimeout(function () { host.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" }); }, 120);
        });
      }
    }
    w.appendChild(host);
    if (locked) { host.hidden = true; }
    if (l.audio) {
      var vl = document.createElement("p"); vl.className = "lvoicelabel"; vl.textContent = "A voice memo for you"; host.appendChild(vl);
      var au = document.createElement("audio");
      au.className = "lvoice"; au.controls = true; au.preload = "metadata"; au.src = l.audio;
      var resumeBg = false;
      au.addEventListener("play", function () { resumeBg = musicOn; if (musicOn) { muteBackgroundMusic(); } });
      var done = function () { if (resumeBg) { resumeBg = false; unlockBackgroundMusic(); } };
      au.addEventListener("pause", done); au.addEventListener("ended", done);
      host.appendChild(au);
      if (l.captions && l.captions.length) {
        var cap = document.createElement("div"); cap.className = "lcap"; cap.setAttribute("aria-live", "polite"); host.appendChild(cap);
        var cues = [];
        var buildCues = function () {
          cues = [];
          var evenly = typeof l.captions[0] === "string";
          var dur = au.duration;
          if (evenly && !(dur > 0 && isFinite(dur))) { return; }
          var total = 0;
          if (evenly) { l.captions.forEach(function (c) { total += c.length + 8; }); }
          var acc = 0;
          l.captions.forEach(function (c) {
            if (evenly) { cues.push({ t: acc / total * dur, text: c }); acc += c.length + 8; }
            else { cues.push({ t: c[0], text: c[1] }); }
          });
        };
        au.addEventListener("loadedmetadata", buildCues);
        var showCap = function () {
          if (!cues.length) { buildCues(); }
          var cur = "";
          for (var i = 0; i < cues.length; i++) { if (au.currentTime >= cues[i].t) { cur = cues[i].text; } else { break; } }
          cap.textContent = cur;
          cap.className = cur ? "lcap on" : "lcap";
        };
        au.addEventListener("timeupdate", showCap);
        au.addEventListener("seeked", showCap);
        au.addEventListener("ended", function () { cap.className = "lcap"; });
      }
    }
    String(l.body || "").split(/\n{2,}/).forEach(function (p) {
      if (!p.trim()) { return; }
      var e = document.createElement("p"); e.className = "lp"; e.textContent = p.trim(); host.appendChild(e);
    });
    var s = document.createElement("div"); s.className = "seal"; s.setAttribute("aria-hidden", "true"); s.textContent = "♥︎";
    if (l.photos && l.photos.length) {
      var pw = document.createElement("div"); pw.className = "lphotos";
      l.photos.forEach(function (src) {
        var pi = document.createElement("img"); pi.src = src; pi.alt = "A picture of me for you"; pi.loading = "lazy"; pw.appendChild(pi);
      });
      host.appendChild(pw);
    }
    host.appendChild(s);
    return w;
  }

  (function renderLetters() {
    var box = $("#letters");
    var L = (window.LETTERS || []).slice().sort(function (a, b) { return String(b.date).localeCompare(String(a.date)); });
    var total = L.length;
    if (!total) {
      var e = document.createElement("p"); e.className = "sub";
      e.textContent = "No letters yet. The first one is on its way.";
      box.appendChild(e); return;
    }

    var pager = document.createElement("div"); pager.className = "pager";
    var prev = document.createElement("button"); prev.type = "button"; prev.id = "lprev"; prev.className = "btn no"; prev.textContent = "Previous";
    var pc = document.createElement("span"); pc.className = "pcount"; pc.id = "lpcount"; pc.setAttribute("aria-live", "polite");
    var next = document.createElement("button"); next.type = "button"; next.id = "lnext"; next.className = "btn no"; next.textContent = "Next";
    pager.appendChild(prev); pager.appendChild(pc); pager.appendChild(next);

    var holder = document.createElement("div"); holder.className = "lholder";
    var chips = document.createElement("div"); chips.className = "chips";
    var chipEls = [], cur = total;
    pager.hidden = chips.hidden = total < 2;

    function draw(num, animate) {
      cur = num;
      holder.innerHTML = "";
      var l = L[total - num];
      var tag = num === total ? (l.date === todayISO() ? "Today's letter" : "Latest letter") : "";
      holder.appendChild(letterEl(l, num, tag, animate));
      pc.textContent = "Letter " + num + " of " + total;
      prev.disabled = num <= 1; next.disabled = num >= total;
      chipEls.forEach(function (c, i) { c.setAttribute("aria-current", i + 1 === num ? "true" : "false"); });
    }

    for (var k = 1; k <= total; k++) {
      (function (num) {
        var c = document.createElement("button"); c.type = "button"; c.className = "chip"; c.textContent = String(num);
        c.setAttribute("aria-label", "Love letter " + num);
        c.addEventListener("click", function () { draw(num, true); });
        chips.appendChild(c); chipEls.push(c);
      })(k);
    }
    prev.addEventListener("click", function () { if (cur > 1) { draw(cur - 1, true); } });
    next.addEventListener("click", function () { if (cur < total) { draw(cur + 1, true); } });
    document.addEventListener("keydown", function (ev) {
      if ($("#p-letters").hidden || $("#letters").hidden) { return; }
      if (ev.key === "ArrowLeft" && cur > 1) { draw(cur - 1, true); }
      if (ev.key === "ArrowRight" && cur < total) { draw(cur + 1, true); }
    });

    box.appendChild(pager); box.appendChild(holder); box.appendChild(chips);
    draw(total, false);

    window.__letterCount = total;
  })();

  /* ---------- Letters password gate ---------- */

  var PASS_HASH = "6621d5ee5c3eacd61c9003e6f42d6d04a841c6dddd3db502da4671d884412972";

  function sha256Hex(s) {
    return crypto.subtle.digest("SHA-256", new TextEncoder().encode(s)).then(function (buf) {
      return Array.prototype.map.call(new Uint8Array(buf), function (b) {
        return ("0" + b.toString(16)).slice(-2);
      }).join("");
    });
  }

  function unlockLetters() {
    $("#lgate").hidden = true;
    $("#letters").hidden = false;
    var total = window.__letterCount || 0;
    if (total) { $("#lcount").textContent = total + (total === 1 ? " love letter so far" : " love letters so far"); }
    try { sessionStorage.setItem("hh-unlocked", "1"); } catch (e) {}
  }

  function tryPass() {
    var val = $("#lpass").value.trim().toLowerCase();
    if (!window.crypto || !crypto.subtle) { $("#lerr").textContent = "Open the site over https to unlock."; return; }
    sha256Hex(val).then(function (h) {
      if (h === PASS_HASH) { unlockLetters(); }
      else { $("#lerr").textContent = "Wrong password."; buzz(); $("#lpass").select(); }
    });
  }

  $("#lgo").addEventListener("click", tryPass);
  $("#lpass").addEventListener("keydown", function (e) { if (e.key === "Enter") { tryPass(); } });
  try { if (sessionStorage.getItem("hh-unlocked") === "1") { unlockLetters(); } } catch (e) {}

  /* ---------- Game picker ---------- */

  var GAMES = {
    game: { file: "game.html", help: "Click inside the game to start. If it stays black, open it full screen." },
    fruit: { file: "fruit.html", help: "Tap or click to drop fruit. Two of the same fruit merge into a bigger one. Chain merges quickly for a combo. Do not let the pile cross the red line." },
    froyo: { file: "froyo.html", help: "Fill the cup to the PERFECT line, add toppings and a drizzle, and serve before the timer runs out. Fast, accurate orders earn bonuses and tips." },
    wings: { file: "wings.html", help: "Ten levels: cross the road, chop, fry, toss the wings, make your buldak, eat it, take care of business (bidet or paper, then wash up!), then three bonus rounds: sauce beats, wing rain and a neon night drive. On a phone, use the arrow pad, swipe, or tap. Tap Open full screen for a bigger view." }
    ,
    math: { file: "math.html", help: "Tile Quest: learn multiplying binomials one tiny step at a time. No timers, no penalties. Tap Open full screen for a bigger view." },
    beat: { file: "hellbeat.html", help: "A rhythm game! Hit the arrows as they reach the top. Arrow keys, WASD or IJKL, or tap the screen on a phone. Hold long notes, keep your health up, and beat the song. Pick a song and difficulty, and tap Open full screen for the best view." }
  };
  var curGame = "game";

  function pickGame(name) {
    if (!GAMES[name]) { name = "game"; }
    curGame = name;
    Array.prototype.forEach.call(document.querySelectorAll("[data-game]"), function (b) {
      b.setAttribute("aria-pressed", b.getAttribute("data-game") === name ? "true" : "false");
    });
    $("#gbox").setAttribute("data-g", name);
    $("#ghelp").textContent = GAMES[name].help;
    $("#gfull").setAttribute("href", GAMES[name].file);
    var f = $("#gframe");
    if (f.getAttribute("src") !== GAMES[name].file) { f.setAttribute("src", GAMES[name].file); }
  }
  Array.prototype.forEach.call(document.querySelectorAll("[data-game]"), function (b) {
    b.addEventListener("click", function () { pickGame(b.getAttribute("data-game")); });
  });

  /* ---------- Song of the day ---------- */

  function seeded(seed) {
    var a = seed >>> 0;
    return function () {
      a = (a + 0x6D2B79F5) >>> 0;
      var t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function dayNumber() {
    var n = new Date();
    return Math.floor(Date.UTC(n.getFullYear(), n.getMonth(), n.getDate()) / 86400000);
  }
  function songOfTheDay() {
    var S = window.SONGS || [];
    var pins = window.SONG_PINS || {}, pin = pins[todayISO()];
    if (pin) {
      for (var i = 0; i < S.length; i++) { if (S[i].id === pin) { return S[i]; } }
      return { id: pin };
    }
    if (!S.length) { return null; }
    var order = S.map(function (_, i) { return i; }), rnd = seeded(20261120);
    for (var k = order.length - 1; k > 0; k--) {
      var j = Math.floor(rnd() * (k + 1)), t = order[k]; order[k] = order[j]; order[j] = t;
    }
    return S[order[dayNumber() % S.length]];
  }
  function setSong(title, artist, cover) {
    $("#npTitle").textContent = title || "Today's song";
    $("#npArtist").textContent = artist || "";
    var sl = $("#sleeve"), im = $("#npCover");
    if (cover) {
      im.onerror = function () { sl.classList.add("noimg"); };
      im.onload = function () { sl.classList.remove("noimg"); };
      im.setAttribute("src", cover);
    } else { sl.classList.add("noimg"); }
  }
  (function renderSong() {
    var s = songOfTheDay();
    $("#npDate").textContent = "Today's pick  ·  " + fmt(todayISO());
    if (!s) { setSong("No songs yet", "", ""); return; }
    setSong(s.title, s.artist, s.cover);
    $("#dayframe").setAttribute("data-src", "https://open.spotify.com/embed/track/" + s.id + "?utm_source=generator&theme=0");
    if (!s.title || !s.cover) {
      try {
        fetch("https://open.spotify.com/oembed?url=" + encodeURIComponent("https://open.spotify.com/track/" + s.id))
          .then(function (r) { return r.json(); })
          .then(function (d) { setSong(s.title || d.title, s.artist, s.cover || d.thumbnail_url); })
          .catch(function () {});
      } catch (e) {}
    }
  })();
  $("#whole").addEventListener("toggle", function () {
    var sf = $("#sframe");
    if ($("#whole").open && sf.getAttribute("src") !== WHOLE_URL) {
      sf.setAttribute("src", WHOLE_URL);
    }
  });

  show(location.hash.slice(1));

})();
</script>

</body>
</html>
