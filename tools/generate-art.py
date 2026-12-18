"""Generate the local illustrations used by the ipet demo. Requires Pillow."""
from pathlib import Path
from PIL import Image, ImageDraw

OUT = Path(__file__).resolve().parents[1] / 'miniprogram' / 'assets'
OUT.mkdir(parents=True, exist_ok=True)
S = 3
INK = '#405a43'


class Art:
    def __init__(self, w, h):
        self.im = Image.new('RGBA', (w * S, h * S))
        self.d = ImageDraw.Draw(self.im)

    def box(self, box):
        return tuple(round(n * S) for n in box)

    def ellipse(self, box, fill, outline=None, width=2):
        self.d.ellipse(self.box(box), fill, outline, round(width * S))

    def rect(self, box, radius, fill, outline=None, width=2):
        self.d.rounded_rectangle(self.box(box), round(radius * S), fill, outline, round(width * S))

    def poly(self, points, fill, outline=None, width=2):
        pts = [self.box(p) for p in points]
        self.d.polygon(pts, fill=fill)
        if outline:
            self.d.line(pts + [pts[0]], fill=outline, width=round(width * S), joint='curve')

    def line(self, points, color=INK, width=2):
        pts = [self.box(p) for p in points]
        self.d.line(pts, fill=color, width=round(width * S), joint='curve')
        for x, y in (points[0], points[-1]):
            r = width / 2
            self.ellipse((x-r, y-r, x+r, y+r), color)

    def save(self, name):
        self.im.save(OUT / (name + '.png'), optimize=True)


def hero():
    a = Art(360, 330)
    # Arched window and soft ground shadow
    a.rect((61, 13, 312, 288), 123, '#c7dcb7')
    a.rect((74, 26, 299, 281), 110, '#e8efd7')
    a.ellipse((231, 56, 273, 98), '#f4d789')
    a.line([(82, 140), (292, 140)], '#b1cba4', 3)
    a.line([(186, 34), (186, 140)], '#b1cba4', 3)
    a.ellipse((22, 282, 349, 319), '#adc89f')
    # Plant at the edge of the scene
    a.line([(43, 272), (39, 214), (29, 192)], '#537650', 3)
    a.line([(40, 248), (55, 222), (62, 205)], '#537650', 3)
    a.ellipse((16, 184, 36, 215), '#76996d')
    a.ellipse((48, 195, 68, 225), '#87a878')
    a.ellipse((22, 221, 40, 244), '#96b580')
    a.poly([(24, 254), (59, 254), (54, 285), (30, 285)], '#ca8b69', INK, 2)
    a.rect((21, 249, 62, 258), 4, '#e7a882', INK, 2)
    # Dog body, tail and paws
    a.ellipse((275, 216, 330, 275), '#c58955', INK, 3)
    a.ellipse((181, 164, 300, 290), '#e4ac70', INK, 3)
    a.ellipse((203, 192, 276, 281), '#f7d6a0')
    a.rect((192, 254, 228, 293), 15, '#e8b77e', INK, 3)
    a.rect((258, 253, 295, 294), 15, '#e8b77e', INK, 3)
    a.ellipse((191, 73, 303, 191), '#e9b77a', INK, 3)
    a.ellipse((175, 91, 207, 160), '#b97848', INK, 3)
    a.ellipse((285, 88, 317, 160), '#b97848', INK, 3)
    a.ellipse((210, 128, 284, 179), '#f6d6a4')
    a.ellipse((215, 112, 224, 124), INK)
    a.ellipse((269, 111, 278, 123), INK)
    a.ellipse((239, 134, 256, 146), INK)
    a.line([(247, 145), (247, 153), (239, 158), (232, 155)], INK, 2)
    a.line([(247, 153), (255, 158), (263, 155)], INK, 2)
    a.ellipse((219, 133, 230, 140), '#e7a07b')
    a.ellipse((268, 132, 279, 139), '#e7a07b')
    a.line([(204, 179), (222, 187), (249, 190), (280, 183)], '#688c64', 7)
    a.ellipse((242, 187, 256, 202), '#e6bf62', INK, 2)
    # Cat tail, body, ears and head
    a.line([(105, 273), (83, 267), (77, 252), (82, 239), (92, 238)], INK, 15)
    a.line([(105, 273), (83, 267), (77, 252), (82, 239), (92, 238)], '#d79659', 10)
    a.ellipse((98, 187, 193, 293), '#e3a467', INK, 3)
    a.ellipse((120, 218, 173, 285), '#f6d5a5')
    a.poly([(101, 151), (104, 102), (137, 133)], '#e3a467', INK, 3)
    a.poly([(159, 133), (190, 103), (193, 153)], '#e3a467', INK, 3)
    a.poly([(109, 137), (111, 116), (127, 135)], '#db9d85')
    a.poly([(168, 135), (185, 116), (186, 139)], '#db9d85')
    a.ellipse((96, 128, 197, 214), '#e8ae71', INK, 3)
    a.line([(139, 132), (142, 145)], '#bd7d49', 4)
    a.line([(152, 132), (151, 143)], '#bd7d49', 4)
    a.line([(112, 171), (118, 167), (124, 171)], INK, 3)
    a.line([(167, 170), (173, 166), (179, 170)], INK, 3)
    a.poly([(140, 180), (151, 180), (146, 186)], '#a96754')
    a.line([(146, 186), (141, 192), (135, 190)], INK, 2)
    a.line([(146, 186), (151, 192), (157, 190)], INK, 2)
    for y in (179, 186):
        a.line([(105, y), (91, y-3)], INK, 2)
        a.line([(187, y), (200, y-3)], INK, 2)
    a.rect((106, 267, 139, 295), 12, '#e9b77a', INK, 3)
    a.rect((155, 267, 188, 295), 12, '#e9b77a', INK, 3)
    a.save('hero')


def icon(name):
    a = Art(80, 80)
    if name == 'cat':
        a.poly([(17, 34), (17, 14), (34, 27)], '#efb577', INK, 2)
        a.poly([(46, 27), (63, 14), (63, 35)], '#efb577', INK, 2)
        a.ellipse((13, 24, 67, 65), '#f2bd82', INK, 2)
        a.ellipse((25, 39, 30, 45), INK); a.ellipse((50, 39, 55, 45), INK)
        a.poly([(36, 47), (44, 47), (40, 52)], '#b77960')
        a.line([(40, 52), (35, 56), (32, 54)], INK, 2)
        a.line([(40, 52), (45, 56), (48, 54)], INK, 2)
    elif name == 'dog':
        a.ellipse((18, 17, 62, 65), '#e6ad72', INK, 2)
        a.ellipse((11, 22, 26, 50), '#ad794e', INK, 2)
        a.ellipse((55, 22, 69, 50), '#ad794e', INK, 2)
        a.ellipse((25, 42, 55, 61), '#f8d6a1')
        a.ellipse((27, 32, 32, 39), INK); a.ellipse((48, 32, 53, 39), INK)
        a.ellipse((36, 43, 45, 49), INK)
        a.line([(40, 49), (35, 54), (30, 53)], INK, 2)
        a.line([(40, 49), (45, 54), (50, 53)], INK, 2)
    elif name == 'clean':
        a.poly([(12, 43), (68, 43), (59, 61), (21, 61)], '#91b8a1', INK, 2)
        a.ellipse((11, 36, 69, 48), '#c2ddc8', INK, 2)
        a.line([(29, 31), (29, 19)], INK, 2)
        a.line([(23, 25), (35, 25)], INK, 2)
        a.line([(49, 29), (49, 12)], INK, 2)
        a.line([(41, 20), (57, 20)], INK, 2)
    else:
        a.ellipse((17, 25, 63, 66), '#e9aa8e', INK, 2)
        for box in [(10, 19, 23, 36), (25, 10, 38, 28), (42, 10, 55, 28), (57, 19, 70, 36)]:
            a.ellipse(box, '#f2bea4', INK, 2)
        a.ellipse((30, 40, 50, 57), '#f5cbb4')
    a.save(name)


def tabs():
    for name in ('home', 'orders', 'profile'):
        for active in (False, True):
            a = Art(48, 48)
            color = '#306b50' if active else '#737d73'
            if name == 'home':
                a.line([(7, 23), (24, 8), (41, 23)], color, 3)
                a.line([(12, 21), (12, 39), (36, 39), (36, 21)], color, 3)
                a.line([(20, 39), (20, 28), (28, 28), (28, 39)], color, 3)
            elif name == 'orders':
                a.rect((12, 7, 36, 41), 4, None, color, 3)
                for y in (18, 25, 32): a.line([(18, y), (30, y)], color, 2)
            else:
                a.ellipse((16, 7, 32, 23), None, color, 3)
                a.line([(8, 39), (10, 33), (15, 29), (21, 27), (27, 27), (33, 29), (38, 33), (40, 39)], color, 3)
            a.save(name + ('-active' if active else ''))


if __name__ == '__main__':
    hero()
    for name in ('cat', 'dog', 'clean', 'care'): icon(name)
    tabs()
