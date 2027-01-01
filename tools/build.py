"""Build the two self-contained browser games with Python 3.10 or newer."""

import base64
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SRC = ROOT / "src"
ASSETS = ROOT / "assets"

FONTS = [
    ("Logo", "pixelify-sans", 700),
    ("Bit", "press-start-2p", 400),
    ("UI", "space-grotesk", 600),
]


def read(path: Path) -> str:
    return path.read_text(encoding="utf-8-sig")


def encode(path: Path) -> str:
    return base64.b64encode(path.read_bytes()).decode("ascii")


def between(source: str, start: str, end: str) -> str:
    start_index = source.index(start)
    return source[start_index:source.index(end, start_index)]


def fonts_css() -> str:
    rules = []
    for family, font, weight in FONTS:
        data = encode(ASSETS / "fonts" / f"{font}-latin-{weight}-normal.woff2")
        license_text = read(ASSETS / "fonts" / f"{font}-OFL.txt")
        rules.append(
            f'@font-face{{font-family:{family};src:url(data:font/woff2;base64,{data}) '
            f'format("woff2");font-weight:{weight}}}\n/* {license_text} */\n'
        )
    return "".join(rules)


def rpg_script(arcade: str) -> str:
    # Both games use the same sprites, terrain drawing, jump physics, and frame loop.
    shared = arcade[:arcade.index("const stages=")]
    shared = shared.replace(
        "stamp($('flag'),flag);stamp($('coin'),star);", "stamp($('stargem'),star);"
    )
    shared = shared.replace(
        "part(arm,6,-15,air?-2.15:-.63+step*.98);",
        "part(arm,6,-15,p.slash>0?-1.65:air?-2.15:-.63+step*.98);",
    )
    shared = shared.replace(
        "c.drawImage(jacket,-8,-17);", "c.drawImage(p===hero?wornJacket():jacket,-8,-17);"
    )
    shared = shared.replace(
        "c.drawImage(bow,-16+lean,-38);", "c.drawImage(bow,-16+lean,-38);if(p===hero)weapon(p,t);"
    )
    effects = between(arcade, "function unlock()", "function hurt(").replace(
        "const sounds={",
        "const sounds={slash:[340,58,.12,'triangle'],spell:[430,1740,.24,'sine'],"
        "coin:[1180,1330,.11,'sine'],",
    )
    fullscreen = between(arcade, "const app=", "go.onclick=accept")
    movement = between(arcade, " const move=+held", " for(let s of stars)if(!s.got&&")
    movement = movement.replace("11,469", "11,width-11")
    movement = movement.replace(
        "if(p.y>305){hurt(true);return}", "if(p.y>277){damage(2,0,true);return}"
    )
    movement = movement.replace("if(move)p.dir=move;", "if(move&&!p.dashTime)p.dir=move;")
    movement = movement.replace(
        "p.vx+=clamp(move*157-p.vx,-accel*dt,accel*dt);",
        "if(p.dashTime){p.vx=p.dir*336;p.vy=0}else p.vx+=clamp(move*157-p.vx,-accel*dt,accel*dt);",
    )
    movement = movement.replace(
        "if(jumpBuffer>0&&(p.on||p.grace>0||p.extra))",
        "if(!p.dashTime&&jumpBuffer>0&&(p.on||p.grace>0||(canDouble()&&p.extra)))",
    )
    movement = movement.replace("if(!p.on){", "if(!p.on&&!p.dashTime){")
    movement = movement.replace(
        "p.on=a;p.drop=null;p.vy=0;",
        "if(!p.dashTime&&p.vy>165&&move)burst(p.x,p.y,5,['#ead6ff','#fff'],35);"
        "p.on=a;p.drop=null;p.vy=0;",
    )
    rpg = read(SRC / "rpg.js").replace("/*movement*/", movement)
    frame_loop = arcade[arcade.index("let last=0,accum=0;"):].replace("start(0);", "init();")
    return shared + effects + fullscreen + rpg + frame_loop


def rpg_shell(shell: str) -> str:
    shell = shell.replace("Minette's Star Quest</title>", "Minette's Star Quest • The Moonbell</title>")
    shell = shell.replace("</style>", read(SRC / "rpg.css") + "</style>")
    shell = shell.replace(
        '<div class="tools">',
        '''<div class="tools">
<button id="char" title="Character (I)" aria-label="Character"><span aria-hidden="true">◆</span> Character</button><button id="book" title="Journal (Q)"><svg viewBox="0 0 24 24"><path d="M4 2h16v20H4v-2H2V4h2zm1 15h13V4H5zm1 2v1h12v-1zM8 6h7v2H8zm0 4h5v2H8z" fill-rule="evenodd"/></svg>Journal</button>''',
    )
    shell = shell.replace(
        between(shell, '<img id="back"', '<div class="pad">'), read(SRC / "arena.html") + "\n"
    )
    shell = shell.replace(
        '<button id="jump">Jump</button>',
        '<button id="hit">Hit</button><button id="magic">Cast</button><button id="use">Use</button>'
        '<button id="dash">Dash</button><button id="jump">Jump</button>',
    )
    shell = shell.replace(
        between(shell, '<div class="hint"><kbd>Space ×2', '<button id="help">'),
        '''<div class="hint"><kbd>J</kbd><span>Attack</span></div>
<div class="hint"><kbd>K</kbd><span>Magic</span></div>
<div class="hint"><kbd>E</kbd><span>Interact</span></div>
<div class="hint"><kbd>H</kbd><span>Potion</span></div>
</div><span class="touch">Touch controls active</span>''',
    )
    shell = shell.replace("How to play", "Controls")
    shell = shell.replace(
        "</main>", '<audio id="score" preload="none" src="data:audio/mpeg;base64,##score##"></audio></main>'
    )
    for placeholder, filename in [
        ("##town##", "town.png"),
        ("##woods##", "woods.png"),
        ("##score##", "moonbell-loop.mp3"),
    ]:
        shell = shell.replace(placeholder, encode(ASSETS / filename))
    return shell


def main() -> None:
    shell = read(SRC / "shell.html")
    arcade = read(SRC / "game.js")
    fonts = fonts_css()
    valley = encode(ASSETS / "valley.png")
    for name, template, script in [
        ("arcade.html", shell, arcade),
        ("index.html", rpg_shell(shell), rpg_script(arcade)),
    ]:
        rendered = template.replace("/*fonts*/", fonts).replace("##sky##", valley).replace("//game", script)
        remaining = [marker for marker in ("##sky##", "##town##", "##woods##", "##score##", "/*movement*/") if marker in rendered]
        if remaining:
            raise ValueError(f"{name} contains unsubstituted build markers: {remaining}")
        (ROOT / name).write_text(rendered, encoding="utf-8", newline="\n")
        print(f"Built {name}")


if __name__ == "__main__":
    main()
