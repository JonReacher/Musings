"""Author the operator's head in the original MakeHuman bind pose (+Y, -Z)."""

from functools import cache
from pathlib import Path

import fast_simplification
import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter
from scipy.spatial import cKDTree

from glb import GLB
from mesh import Y, frame, normals_at, rot, srgb, unit
from textiles import badge

# The source facial UV island is sideways. Keep it at native texel density,
# separate from the rest of the body map, including room for mip filtering.
SKIN_ORIGIN = (1536, 802)
SKIN_SIZE = 512
HEAD = 5


def _ease(a, b, value):
    t = np.clip((value-a)/(b-a), 0., 1.)
    return t*t*(3-2*t)


def _bell(t):
    return np.exp(-t*t)


@cache
def _source():
    model = GLB(Path(__file__).resolve().parents[3] / 'browser-game-character/browser-game-character.glb')
    prim = model.doc['meshes'][0]['primitives'][0]
    attr = prim['attributes']
    return (model.stream(attr['POSITION']).astype(float),
            model.stream(prim['indices']).reshape(-1, 3),
            model.stream(attr['TEXCOORD_0']).astype(float),
            np.asarray(model.image(0)))


def _tan(rgb):
    return (rgb/255.-.5) * [.938, .975, .973] + [.318, .345, .367]


# The crown sits underneath the helmet and the scout cap, leaving
# space on the portrait page to unwrap the neck without downsampling
# the visible face. Resolution peaks just under the jaw.
NECK_ROWS = [1.43, 1.526, 1.54, 1.573, 1.60, 1.624, 1.65, 1.678]
NECK_PIXELS = [4, 6, 10, 31, 49, 65, 77, 82]


def _neck_texture(noise, smudge):
    v, u = np.indices(noise.shape)+.5
    height = np.interp(u, NECK_PIXELS, NECK_ROWS)
    angle = np.abs(v-256.)/87.
    # Account for the difference in texel density around and along the neck.
    grain = gaussian_filter(noise, (1.22, .3))
    salt = np.maximum(0, grain-.45)**1.3
    # Short whiskers turn under the jaw and fade toward the hollow
    # of the throat. A few oblique folds sit below the larynx.
    beard = _ease(1.590, 1.627, height-.013*angle+.004*smudge)*_ease(1.57, .94, angle)
    pore = .013*noise+.041*grain+.019*smudge-(salt-.026)*(.102+.25*beard)
    fold = height-.009*angle+.001*smudge
    crease = np.zeros_like(fold)
    for h in [1.55, 1.559, 1.585]:
        crease += .045*_bell((fold-h)/.00195)-.024*_bell((fold-h+.002)/.0016)
    pore -= crease*_ease(1.45, .2, angle)
    fade = _ease(1.52, 1.549, height)*_ease(1.657, 1.618, height)*_ease(2.64, 2.12, angle)
    return .82 + (fade*pore)[..., None]


@cache
def skin_texture():
    """Bake a short beard, brows and creases onto the CC0 skin."""
    u0, v0 = SKIN_ORIGIN
    albedo = _tan(_source()[-1][v0:v0+SKIN_SIZE, u0:u0+SKIN_SIZE])
    base = albedo.copy()
    y, x = np.mgrid[:SKIN_SIZE, :SKIN_SIZE].astype(float)
    y -= 256.5
    side = np.abs(y)
    rng = np.random.default_rng(83)
    noise = rng.standard_normal(x.shape)
    grain = gaussian_filter(noise, .6)
    mottling = 8*gaussian_filter(noise, 2.3)
    smudge = 31*gaussian_filter(noise, 9.)

    # Slightly cool the five o'clock shadow. Preserve the vermilion border
    # and philtrum. Mask the edges softly so no hard beard line is visible.
    mouth = _bell((x-326)/34) * _bell(side/57)
    stubble = _ease(349, 397, x+.62*side+3.9*smudge) * _ease(510, 442, x)
    moustache = _bell((x-297)/16) * _bell(side/53) * (.6+.4*_ease(1, 13, side))
    beard = np.maximum(stubble*(1-mouth), moustache*.92)
    albedo -= (beard*(1+.38*grain+.23*noise))[..., None]*[.122, .085, .058]
    albedo += (mouth**1.45)[..., None]*[-.052, .021, .038]
    albedo += (.008*noise + .019*grain + .014*mottling)[..., None]
    albedo -= (_bell((side-70)/49)*_bell((x-183)/27))[..., None] * [.075, .062, .046]
    albedo -= (_bell((side-36-(x-277)*.67)/3.8)*_bell((x-293)/25))[..., None]*.038

    # The nose, chin and sun-exposed cheeks carry pores and broken,
    # irregular patches of dried dust. Keep the corners of the eyes clear.
    cheek = _bell((x-222)/46)*_bell((side-92)/68)
    pores = np.maximum(0, grain-.35)**1.35
    albedo -= (pores*(.096+.14*cheek+.125*beard))[..., None]
    albedo += (cheek*(.62+.38*mottling))[..., None]*[.018, -.018, -.015]
    dirt = np.clip(.57+.35*smudge+.25*mottling+.21*grain, 0., 1.)
    streak = _bell((x-232+.27*y-12*smudge)/37)*_bell((side-125)/61)
    nose = _bell((x-211)/35)*_bell((y+5)/18)
    chin = _bell((x-387)/34)*_bell((y-31)/69)
    dust = dirt*(.29*streak+.17*nose+.13*chin)
    albedo += (np.array([.199, .166, .103])-albedo)*dust[..., None]

    # Warm creases and small highlights on the glabella and lower lids.
    inner = side-.27*(143-x)
    wrinkle = _bell((inner-9)/2.3)*_bell((x-149)/18)
    fold = _bell((x-208+.011*(side-74)**2)/2.5)*_bell((side-76)/33)
    nostril = _bell((x-264+.26*(side-13))/3.1)*_bell((side-13)/5.)
    seam = _bell((x-323-.005*side**2)/12.)*_bell(side/32)
    albedo -= (.103*wrinkle+.082*fold+.15*nostril+.16*seam)[..., None]
    # Nasolabial fold and the lower lid catch light just below the crease.
    lash_bag = x-211+.012*(side-72)**2+1.25*np.sign(y)
    cheek_line = side-39-.67*(x-279)+.004*(x-293)**2+2.1*np.sign(y)
    for distance, mask in [(lash_bag, _bell((side-75)/35)), (cheek_line, _bell((x-294)/26))]:
        relief = .048*_bell((distance-1.8)/2.)-.077*_bell((distance+1.6)/2.1)
        albedo += (mask*relief)[..., None]
    for center in [116, 124]:
        forehead = x-center+.007*(side-58)**2+1.5*smudge
        albedo -= (.051*_bell(forehead/1.65)*_bell((side-49)/46))[..., None]
    eye = _ease(46, 57, side)*_ease(91, 79, side)
    lash = _bell((x-173-.015*(side-73)**2)/2.3)
    rim = _bell((x-190+.009*(side-70)**2)/1.6)
    albedo += (eye*(-.179*lash+.065*rim))[..., None]
    for slope in [-.18, .26, .53]:
        corner = _bell((x-183-slope*(side-92))/1.8)*_bell((side-105)/14)
        albedo -= (.071*corner)[..., None]

    # Weathered cheek planes and the fold beneath the lower lip.
    groove = x-347+.011*(side-4)**2
    albedo += (_bell(side/34)*(.029*_bell((groove-6)/3.)-.084*_bell(groove/4.)))[..., None]
    albedo -= (.064*_bell((x-253-.35*(side-76))/23)*_bell((side-109)/48))[..., None]
    # Each brow follows the orbital ridge. A softly broken edge keeps the
    # stern expression without requiring translucent hair cards.
    ridge = np.interp(side, [16, 32, 63, 92, 108, 130], [163, 158, 151, 150, 154, 167])
    ridge += 1.9*np.sign(y)*_bell((side-73)/41)
    width = np.interp(side, [15, 28, 60, 105, 132], [3, 6.5, 6.2, 4.5, .6])
    hair = np.sin(2.6*y + np.sign(y)*(x-ridge)*(.5+side*.015))
    brow = _ease(11, 28, side)*_ease(135, 115, side)
    brow *= _ease(1.46, .4, np.abs(x-ridge+1.6*grain+.56*hair)/width)
    nick = y+91+.29*(x-153)+.66*noise
    scar = _bell(nick/2.)*_bell((x-152)/15.)
    albedo += (.028*scar-.018*_bell((nick-1.8)/.75)*_bell((x-154)/14.))[..., None]
    amount = np.clip(brow*(.90+.14*noise+.125*hair)*(1.-.41*scar), 0, .98)
    albedo += (np.array([.103, .075, .055])-albedo)*amount[..., None]
    fade = _ease(250, 182, side) * _ease(480, 428, x) * _ease(0, 105, x)
    # Blend the edge under the jaw into the neck. Let only the finer
    # pores fade here so the edge does not outline the UV island.
    border = np.interp(side, [0, 45, 106, 175, 217, 246], [463, 475, 442, 410, 390, 360])
    blurred = gaussian_filter(albedo, (2., 2., 0.))
    softness = _ease(border-28, border+8, x)
    albedo += (blurred-albedo)*softness[..., None]
    albedo = base+(albedo-base)*fade[..., None]
    albedo[:, :88] = _neck_texture(noise[:, :88], smudge[:, :88])
    return Image.fromarray(np.clip(albedo*255+.5, 0, 255).astype(np.uint8))


def _sculpt(points):
    # Millimetre-scale expression changes, confined to the facial surface.
    # Keep the brow and cheek weld independent of the neck blend.
    x, y, z = points.T*1000
    a = np.abs(x)
    front = _ease(-45, -132, z)
    jaw = _bell((y-1634)/34) * _bell((z+95)/74)
    masseter = _bell((y-1639)/24)*_bell((z+73)/29)
    cheek = _bell((y-1698)/18) * _bell((a-46)/28) * front
    chin = _bell((y-1620)/19) * _bell(a/34)*front
    brow = _bell((y-1739)/9) * _bell((a-20)/32)*front
    mouth = _bell((y-1653)/10)*_bell(a/31)*front
    lid = _bell((y-1728)/4.5) * _bell((a-32)/14) * front
    x = x*(1+.09*jaw+.068*masseter+.041*cheek)
    z -= 3.9*chin + 1.9*cheek + 2.6*brow - 1.4*mouth
    y -= 1.7*chin + 2.1*brow + .88*lid + .27*mouth*(y-1653)
    # A slight off-axis bridge and asymmetrical mouth corner.
    x += .83*_bell((y-1690)/28)*_bell(a/17)*front
    y += .59*np.sign(x)*_bell((y-1655)/11)*_bell((a-20)/14)*front
    # The old mesh continues directly into the trapezius. Round its
    # flared edge into a proper neck section underneath the ear.
    blend = _ease(1641, 1592, y)*_ease(-97, -45, z)
    angle = np.arctan2(x, -z-24)
    h = np.clip((y-1592)/49, 0., 1.)
    x += blend*((64-1.5*h)*np.sin(angle)-x)
    z += blend*(-24-7*h-(59-3*h)*np.cos(angle)-z)
    return np.stack((x, y, z), axis=1)*.001


def _edges(faces):
    """Directed boundary edges of a consistently wound indexed surface."""
    edges = np.stack((faces.ravel(), np.roll(faces, -1, axis=1).ravel()), axis=1)
    _, ids, count = np.unique(np.sort(edges, axis=1), axis=0, return_index=True, return_counts=True)
    return edges[ids[count == 1]]


def _complexion(p, uv, image):
    albedo = _tan(image[tuple((uv[:, ::-1]*2048).astype(int).T)])
    pixels = uv*2048-SKIN_ORIGIN
    valid = np.all((pixels >= 0) & (pixels < SKIN_SIZE), axis=1)
    # Coarse triangles span the brow and reach underneath the helmet.
    # Keep their UVs on the forehead with a gutter before the neck strip.
    pixels[valid, 0] = np.maximum(pixels[valid, 0], 98.)
    soft = gaussian_filter(np.asarray(skin_texture(), float), (1., 1., 0.))
    albedo[valid] = soft[tuple(pixels[valid, ::-1].astype(int).T)] / 255.
    # Close buzz cut at the temples and nape, also visible below a knit cap.
    x, y, z = p.T
    hair = _ease(-.102, -.078, z)*_ease(1.690-.46*(z+.048), 1.721-.46*(z+.048), y)
    hair *= _ease(.088, .075, np.abs(x))
    albedo += (np.array([.087, .068, .047])-albedo)*hair[:, None]
    pixels[(hair > 0) | ~valid] = -1
    return np.clip(albedo, .014, 1.), pixels / SKIN_SIZE


def _neck_rows(p, f, ring, lookup, theta, sections):
    """Continue an open surface along the neck and into the shirt."""
    for y, w, d, z in sections:
        points = np.stack((w*np.sin(theta), np.full(len(ring), y), z-d*np.cos(theta)), axis=1)
        new = np.arange(len(p), len(p)+len(ring))
        a, b = ring[lookup].T
        c, e = new[lookup].T
        f = np.vstack((f, np.stack((b, a, c), 1), np.stack((b, c, e), 1)))
        p = np.vstack((p, points))
        ring = new
    return p, f


def _anatomy():
    base, faces, tex, image = _source()
    # Discard all internal mouth and eye socket geometry. Weld the UV seams
    # before extracting the neck loop, so no cracks can open when it turns.
    outer = (base[:, 1] > 1.585) & (tex[:, 0] > .16) & (tex[:, 1] < .855)
    faces = faces[outer[faces].all(axis=1)]
    idx, remap = np.unique(faces.ravel(), return_inverse=True)
    _, src, rev = np.unique(np.round(base[idx], 6), axis=0, return_index=True, return_inverse=True)
    f = rev[remap].reshape(-1, 3)
    p = _sculpt(base[idx[src]])
    col, uv = _complexion(p, tex[idx[src]], image)
    boundary = _edges(f)
    edge_y = p[boundary[:, 0], 1]
    neck = boundary[edge_y < 1.61]
    mouth = boundary[(edge_y >= 1.61) & (edge_y < 1.70)]
    # Recessed occluder behind the lip line.
    lip = np.stack((mouth[:, 1], mouth[:, 0], np.full(len(mouth), len(p))), axis=1)
    f = np.vstack((f, lip))
    p = np.vstack((p, [0, 1.653, -.142]))
    col = np.vstack((col, [.085, .032, .023]))
    uv = np.vstack((uv, [-1., -1.]))

    # Follow the existing neck boundary down into the collar. The muscle on
    # either side of the throat rotates toward the clavicle as it descends.
    ring, lookup = np.unique(neck, return_inverse=True)
    lookup = lookup.reshape(-1, 2)
    theta = np.arctan2(p[ring, 0], -p[ring, 2]-.024)
    # De-jitter the old shoulder cut while keeping its exact topology.
    order = np.argsort(theta)
    mid = np.unwrap(theta[order])
    theta[order] = .5*mid+.25*np.r_[mid[-1]-2*np.pi,mid[:-1]]+.25*np.r_[mid[1:],mid[0]+2*np.pi]
    p[ring] = np.stack((.064*np.sin(theta), .5*(p[ring, 1]+1.59), -.024-.059*np.cos(theta)), axis=1)
    base_tint = col[ring].mean(axis=0)
    p, f = _neck_rows(p, f, ring, lookup, theta, [
        (1.583, .062, .057, -.022), (1.576, .061, .056, -.021),
        (1.568, .0605, .056, -.019), (1.559, .061, .057, -.018),
        (1.548, .063, .059, -.016), (1.538, .065, .062, -.014),
        (1.526, .067, .065, -.013),
        (1.491, .077, .079, -.008), (1.43, .085, .086, .002)])
    extra = len(p)-len(col)
    col = np.vstack((col, np.tile(base_tint, (extra, 1))))
    uv = np.vstack((uv, np.full((extra, 2), -1.)))
    # The sternocleidomastoid passes behind the ear and divides
    # into a sternal and a clavicular head at its base.
    x, y, z = p.T
    t = np.arctan2(x, -z-.023)
    a = np.abs(t)
    neck = _ease(1.49, 1.538, y)*_ease(1.638, 1.594, y)*_ease(-.113, -.085, z)
    tendon = a-(.878+11.4*(y-1.58)+.014*np.sign(t))
    split = _ease(1.584, 1.53, y)
    ridge = _bell(tendon/(.225-.11*split))
    ridge += (.2+.59*split)*_bell((tendon-.30)/.17)
    groove = _bell((tendon+.258)/.161)
    hollow = _bell((tendon-.56)/.24)
    # Taper the thyroid cartilage into the trachea with a shallower
    # hyoid ridge above it and a soft hollow on each side.
    throat = _bell(t/.245)*_bell((y-1.572)/.012)
    throat += .41*_bell(t/.27)*_bell((y-1.564)/.032)
    throat += .33*_bell(t/.29)*_bell((y-1.589)/.0044)
    offset = neck*(.0064*ridge-.0025*groove-.0024*hollow+.0059*throat)
    # The paired muscles of the nape meet along a shallow central groove.
    back = np.pi-a
    nuchal = _bell(back/.136)
    pairs = _bell((back-.36-2.9*(1.59-y))/.246)
    offset += neck*(.0048*pairs-.0028*nuchal)
    x += offset*np.sin(t)
    z -= offset*np.cos(t)
    shade = .20*_ease(1.621, 1.54, y)+.225*_ease(1.571, 1.511, y)
    shade += neck*(.189*groove-.084*ridge+.115*hollow)
    shade += neck*(.108*_bell((y-1.558)/.006)*_bell(t/.36)-.046*throat)
    shade += neck*(.116*nuchal-.056*pairs)
    shade += .141*neck*_bell((a-2.28)/.44)
    shade += .125*neck*_bell((y-1.598)/.015)*_ease(-.035, -.083, z)
    shade += .04*_ease(1.64, 1.60, y)*_ease(-.018, -.088, z)
    # Soften stubble where it crosses from the painted face to the neck.
    shadow = _ease(1.581, 1.615, y)*_ease(1.654, 1.62, y)*_ease(1.56, .63, a)
    bare = uv[:, 0] < 0
    col[bare] -= shadow[bare, None]*[.064, .048, .033]
    # No intensity jump at the boundary of the painted jaw.
    shade *= _ease(-.112, -.083, z)
    shade[np.all(uv > 0, axis=1)] = 0.
    # Taper the short haircut over the occipital ridge.
    hairline = 1.627+.026*(np.pi-a)+.0026*np.sin(16*t)
    shade += .19*_ease(1.48, 2.38, a)*_ease(hairline, hairline+.028, y)
    col *= (1.-shade)[:, None]
    return p, f, col, uv


def _face(mesh, lod):
    p, f, col, uv = _anatomy()
    n = normals_at(p, f)
    if lod:
        # Keep regular neck rings below the pivot. Unconstrained
        # simplification can stretch triangles from the jaw to the shirt.
        keep, index = np.unique(f[np.all(p[f, 1] >= 1.584, axis=1)], return_inverse=True)
        p_low, f = fast_simplification.simplify(p[keep], index.reshape(-1, 3), target_count=824, agg=3.9)
        edges = _edges(f)
        cut = edges[p_low[edges[:, 0], 1] < 1.61]
        ring, lookup = np.unique(cut, return_inverse=True)
        theta = np.arctan2(p_low[ring, 0], -p_low[ring, 2]-.024)
        p_low, f = _neck_rows(p_low, f, ring, lookup.reshape(-1, 2), theta, [
            (1.562, .062, .060, -.018), (1.522, .067, .067, -.012), (1.43, .085, .086, .002)])
        # The UVs are continuous on the face, so a local smooth fit
        # keeps the eyelids and brow in place as the camera moves away.
        dist, i = cKDTree(p).query(p_low, k=5)
        w = 1./(dist**2 + 1e-12)
        w /= w.sum(axis=1, keepdims=True)
        invalid = np.any((uv < 0) | (uv > 1), axis=1)
        uv = np.sum(uv[i]*w[..., None], axis=1)
        uv[np.any(invalid[i] & (w > .01), axis=1)] = -1.
        col = np.sum(col[i]*w[..., None], axis=1)
        n = unit(np.sum(n[i]*w[..., None], axis=1)+normals_at(p_low, f))
        p = p_low
    _, y, z = p.T
    # Chin, nose and lips follow the skull rigidly. The collar stays on
    # Spine2. Taper the blend higher at the nape to prevent folds
    # as the head lifts while sighting from the crouched position.
    spine = _ease(1.427, 1.57, y)
    nape = _ease(-.080, .043, z)
    weight = spine + _ease(1.57, 1.607+.078*nape, y)
    joint = np.where(weight < 1., 3, 4)
    textured = np.all((uv[f] > .005) & (uv[f] < .995), axis=(1, 2))
    angle = np.arctan2(p[:, 0], -z-.023)
    near_neck = (np.abs(angle) < 2.72) & (y < 1.651) & (z > -.142)
    throat = ~textured & near_neck[f].all(axis=1)
    # Unwrap a little of the underside of the jaw with the throat.
    height = y+.52*np.maximum(-z-.092, 0.)
    neck_uv = np.column_stack((np.interp(height, NECK_ROWS, NECK_PIXELS), 256+87*angle))/512.
    for mask, mapping in [(~(textured | throat), None), (textured, uv), (throat, neck_uv)]:
        part = f[mask]
        if not len(part):
            continue
        ids, rev = np.unique(part, return_inverse=True)
        base = joint[ids]
        bones = (base, base+1, weight[ids]-(base-3))
        mesh.add(p[ids], rev.reshape(-1, 3), bones, 'face' if mapping is not None else 'skin',
                 color=col[ids], normals=n[ids], uv=mapping[ids] if mapping is not None else None)
        if mapping is neck_uv:
            # Retain the sculpted neck tones under the fine-grain layer.
            mesh.parts[mesh.outfit][-1][3][:] = np.clip(col[ids]/.82, 0., 1.)


def _eyes(mesh, lod):
    # Eye whites, limbus, iris and pupil share a curved corneal surface.
    # Keep the same focus and avoid relying on a second transparent draw.
    sections = [(2., 0x100f11), (2.3, 0x372a1c), (4.6, 0x59462d),
                (5.2, 0x483a29), (5.9, 0x231e1b), (6.2, 0xa9a196),
                (9., 0xb3a695), (13., 0x886d60), (15.73, 0x674e43)]
    if lod:
        sections = [(4.5, 0x372b22), (7., 0x918575), (15.75, 0x866d5e)]
    steps = 7 if lod else 22
    theta = np.arange(steps)*np.pi*2/steps
    for sign in (-1, 1):
        points = [[sign*31.5, 1723.9, -153.9]]
        colors = [[.061, .05, .04]]
        faces = []
        for i, (r, tint) in enumerate(sections):
            x, y = r*np.cos(theta), r*np.sin(theta)
            # Tilt the optical axis just below level and let the lower
            # cornea recede behind the outer edge of the lower lid.
            z = -138. - np.sqrt(15.9**2-r*r) + .14*np.maximum(-y, 0.)
            z += (.07+.11*_ease(6, 13, r))*sign*x
            rgb = srgb(tint)
            shade = 1 - .37*_ease(-1, 5, y)
            if 2 < r < 5.3:
                shade += .22*np.sin(theta*9+.08*r)
            color = shade[:, None]*rgb
            # Both corners recede into the socket. A warm inner canthus
            # keeps the whites from shining through as the eyelids meet.
            corner = .81*_ease(-7., -11., sign*x) + .67*_ease(8.5, 12.7, sign*x)
            color *= 1.-corner[:, None]*[.54, .91, .88]
            if not lod and 2 < r < 3:
                color += (_bell((theta-.57)/.235)*.74 + _bell((theta-2.85)/.21)*.135)[:, None]
            colors.extend(np.minimum(color, 1.))
            points.extend(np.stack((x+sign*31.5, y+1723.9, z), axis=1))
            for j in range(steps):
                a = 1+i*steps+j
                b = 1+i*steps+(j+1)%steps
                if i == 0:
                    faces.append((0, b, a))
                else:
                    faces.extend(((a-steps, b, a), (a-steps, b-steps, b)))
        mesh.add(np.asarray(points)*.001, faces, HEAD, 'eye', color=np.asarray(colors))


def _crown(mesh, rings, channel, color=None):
    """Open at the brow, closed at the crown. Millimetres for kit details."""
    mesh.grid(np.array(rings)*.001, HEAD, channel, color, wrap=True)
    top = rings[-1]
    center = np.mean(top, axis=0)
    center[1] += .35
    ids = np.arange(len(top))
    faces = np.stack((ids, np.full(len(top), len(top)), np.roll(ids, -1)), axis=1)
    mesh.add(np.vstack((top, center))*.001, faces, HEAD, channel, color=color)


def _helmet(mesh, lod):
    # Scallop the high cut over the comms and extend coverage at the nape.
    # Independent front / rear depth gives the short peak over the brow.
    steps = 14 if lod else 36
    a = np.arange(steps)*2*np.pi/steps
    u, v = np.sin(a), np.cos(a)
    cut = np.interp(np.arccos(v), np.radians([0, 25, 43, 65, 87, 104, 118, 138, 180]),
                    [1753, 1752, 1747, 1738, 1741, 1735, 1710, 1703, 1701])

    def ring(r, t, dy=0):
        span = (128 + 8*np.maximum(v, 0)*(1-t)**2)*r
        y = cut+(1863-cut)*t+dy
        return np.stack((110*r*u, y, -53-span*v), axis=1)

    if lod:
        lip = [ring(.69, 0, 6), ring(1, 0), ring(1, 0, 9)]
        mesh.grid(np.array(lip)*.001, HEAD, 'dark', wrap=True)
        rings = [ring(1, 0, 9), ring(.96, .55), ring(.7, .84), ring(.32, .98)]
    else:
        # Roll the rubber edge under the helmet and tuck the fabric inside.
        lip = [ring(.73, 0, 7), ring(.97, 0), ring(1., 0, 1), ring(1.008, 0, 6), ring(1., 0, 11)]
        mesh.grid(np.array(lip)*.001, HEAD, 'rubber', wrap=True)
        rings = [ring(.997, 0, 9), ring(1.013, 0, 14), ring(1.008, .2),
                 ring(.997, .38), ring(.958, .59), ring(.867, .76),
                 ring(.697, .894), ring(.455, .968), ring(.155, .997)]
        for i, row in enumerate(rings):
            # Subtle gathered material towards the rim and six stitched gores.
            folds = (np.cos(13*a)*.76+np.sin(7*a)*.7)*np.exp(-i*.4)
            seam = (np.arange(steps) % 6 == 0) * 1.15
            row += (folds-seam)[:, None] * np.stack((u*(1-i/9), np.full(steps, i/9), -v*(1-i/9)), axis=1)
    _crown(mesh, rings, 'camo')

    # Low-profile shroud with the release shoe sloping with the shell.
    base = rot(x=.175)
    center = np.array([0., 1.783, -.188])

    def shroud(offset, size, channel, radius=.002):
        mesh.block(center + base @ offset, size, HEAD, channel, basis=base, radius=radius)

    shroud([0, 0, 0], [.046, .061, .017], 'pad', .005)
    shroud([0, -.005, -.011], [.033, .044, .009], 'gun')
    # Soft rear battery / counterweight envelope.
    mesh.block([0., 1.747, .073], [.113, .057, .039], HEAD, 'harness', radius=.012)
    # The suspension cradles the back of the head under the shell. Curve
    # it up to both ears so the lower rim clears the collar on a head turn.
    a = np.linspace(0, np.pi, 7 if lod else 15)
    nape = [(1664, 60, 45), (1657, 69, 64), (1666, 76, 74), (1715, 85, 83)]
    rows = [np.stack((w*np.cos(a), h+9*np.cos(a)**2, -22+d*np.sin(a)), axis=1)
            for h, w, d in nape]
    mesh.grid(np.array(rows)*.001, HEAD, 'rubber')
    if lod:
        return
    mesh.block([0., 1.68, .054], [.052, .026, .009], HEAD, 'dark', radius=.003)

    # Three continuous raised, subdued seams meet at the crown. Use the
    # gathered rings themselves to avoid any separation over the side cuts.
    for i in range(0, steps//2, 6):
        seam = [r[i] for r in rings] + [r[i+steps//2] for r in reversed(rings)]
        mesh.pipe(np.array(seam)*.001, .00128, HEAD, 'seam', 0x565942, sides=4, caps=False)
    edge = np.array([ring(1.012, 0, 10), ring(1.012, 0, 12)])
    mesh.grid(edge*.001, HEAD, 'harness', wrap=True)
    shroud([0, -.007, -.016], [.021, .025, .004], 'rubber', .001)
    shroud([0, -.021, -.018], [.027, .006, .007], 'iron', .001)
    # Recessed release shoe. The upper catch and lower lip stand proud.
    shroud([0, .009, -.018], [.022, .003, .004], 'rail', 0)
    shroud([0, -.002, -.018], [.011, .006, .002], 'gun', 0)
    shroud([0, -.011, -.018], [.019, .003, .003], 'iron', 0)
    for side in (-1, 1):
        shift = side*.015
        shroud([shift, -.002, -.015], [.005, .031, .004], 'rail', 0)
        bolt = center + base @ [shift, .022, -.008]
        mesh.pipe([bolt, bolt-base[:, 2]*.0037], [.0046, .0032], HEAD, 'iron', sides=7)
        shroud([shift, .022, -.012], [.0037, .0012, .001], 'rubber', 0)
        # Dark suspension mounts with paired bolts above the ear cups.
        r = rot(y=side*.075)
        mesh.block([side*.107, 1.769, -.063], [.016, .03, .087], HEAD, 'harness', radius=.004, basis=r)
        mesh.block([side*.115, 1.767, -.061], [.006, .012, .061], HEAD, 'dark', radius=.002, basis=r)
        for z in [-.093, -.025]:
            x = side*(.114+.075*(z+.063))
            mesh.pipe([[x, 1.771, z], [x+side*.005, 1.771, z]], .0041, HEAD, 'iron', sides=6)
        # Retaining cord returns to a keeper either side of the pack.
        tether = np.array([[109, 1768, -23], [102, 1768, 0], [89, 1760, 24],
                           [69, 1752, 49], [54, 1746, 68]])*[side, 1, 1]
        mesh.pipe(tether*.001, .00225, HEAD, 'rubber', sides=5)
        mesh.block([side*.038, 1.747, .091], [.016, .055, .012], HEAD, 'dark', radius=.003)
        mesh.block([side*.038, 1.74, .097], [.022, .013, .006], HEAD, 'rail', radius=.001)
        mesh.block([side*.038, 1.737, .101], [.014, .011, .004], HEAD, 'strap', radius=0)
        mesh.block([side*.013, 1.759, .098], [.018, .007, .003], HEAD, 'id', radius=0)
    mesh.block([0, 1.762, .092], [.106, .024, .011], HEAD, 'rig', radius=.004)
    mesh.panel(np.array([0, 1.736, .093]), [.052, 0, 0], [0, .017, 0], HEAD, 'decal', uv=badge('serial'))


def _retention(mesh, path, width, channel, thickness=3.5):
    """Webbing with a flat cross section that follows the cheek and jaw."""
    path = np.asarray(path, dtype=float)
    w, d = width*.5, thickness*.5
    if mesh.lod:
        strip = [[w, 0, d], [-w, 0, d], [-w, 0, -d], [w, 0, -d]]
    else:
        r = d*.55
        strip = [[w-r, 0, d], [r-w, 0, d], [-w, 0, d-r], [-w, 0, r-d],
                 [r-w, 0, -d], [w-r, 0, -d], [w, 0, r-d], [w, 0, d-r]]
    rings = []
    for i, center in enumerate(path):
        direction = path[min(i+1, len(path)-1)]-path[max(i-1, 0)]
        # Twist toward the flatter section at the temple. Below the
        # cheekbone the tape rotates back under the angle of the jaw.
        temple = _ease(1641, 1680, center[1]) * _ease(-73, -105, center[2])
        outward = center-[0, 1694, -55-32*temple]
        cross = frame(direction, unit(np.cross(direction, outward)))
        rings.append(center + np.array(strip) @ cross.T)
    mesh.grid(np.array(rings)*.001, HEAD, channel, wrap=True, caps=True)


def _straps(mesh, lod):
    for side in (-1, 1):
        front = [[71, 1765, -117], [70, 1724, -111], [70, 1703, -108], [66, 1671, -104],
                 [62, 1645, -107], [53, 1630, -114], [35, 1615, -136], [23, 1610, -146]]
        rear = [[72, 1723, 23], [73, 1686, 3], [69, 1650, -32],
                [67, 1642, -61], [65, 1638, -91], [60, 1636, -108]]
        if lod:
            front = front[::2] + [front[-1]]
            rear = [rear[i] for i in (0, 2, 5)]
        _retention(mesh, np.array(front)*[side, 1, 1], 16, 'dark')
        _retention(mesh, np.array(rear)*[side, 1, 1], 13, 'harness')
        if not lod:
            mount = rot(.12, .34*side, -.28*side)
            mesh.block([side*.062, 1.64, -.107], [.009, .026, .024], HEAD, 'rubber', radius=.002, basis=mount)
            mesh.block([side*.067, 1.64, -.108], [.004, .009, .017], HEAD, 'rail', radius=0, basis=mount)
    # A cupped pad under the chin joins both branches of the harness.
    cup = [[-33, 1615, -140], [-26, 1611, -148], [-14, 1607, -154], [0, 1605, -156],
           [14, 1607, -154], [26, 1611, -148], [33, 1615, -140]]
    _retention(mesh, [cup[i] for i in (0, 2, 3, 4, 6)] if lod else cup, 23, 'rubber', 6.5)


def _comms(mesh, lod):
    for s in (-1, 1):
        center = [0., 1.707, -.041]
        axis = frame([s, 0, 0], Y)
        if lod:
            mesh.loft(center, [(.065, .044, .035), (.1, .047, .038), (.113, .037, .031)],
                      HEAD, 'pad', basis=axis, power=.8, sides=8)
            continue
        # A soft ear seal under the bevelled cup, with a separate hard lip.
        mesh.loft(center, [(.057, .039, .032), (.065, .047, .04), (.089, .048, .04), (.095, .044, .036)],
                  HEAD, 'rubber', basis=axis, power=.85, sides=14)
        mesh.loft(center, [(.09, .045, .039), (.096, .045, .039), (.102, .042, .037), (.110, .035, .03),
                           (.112, .034, .028)], HEAD, 'rig', basis=axis, power=.76, sides=14)
        # Moulded lip around the hard shell, leading to the ear cushion.
        mesh.loft(center, [(.099, .044, .039), (.101, .043, .038),
                           (.103, .041, .036)], HEAD, 'pad', basis=axis,
                  power=.76, sides=14, caps=False)
        # Spring yoke and pivots. Keep the lower jaw free for the rifle stock.
        for j in (-1, 1):
            path = np.array([[112, 1765, -46+j*9], [115, 1742, -42+j*15],
                             [114, 1725, -40+j*23], [113, 1704, -41+j*25]])*[s, 1, 1]
            mesh.pipe(path*.001, .0021, HEAD, 'gun', sides=5)
            mesh.pipe([[s*.107, 1.704, -.041+j*.025], [s*.116, 1.704, -.041+j*.025]],
                      .0062, HEAD, 'rubber', sides=8)
            mesh.pipe([[s*.115, 1.704, -.041+j*.025], [s*.117, 1.704, -.041+j*.025]],
                      .0038, HEAD, 'iron', sides=7)
        mesh.block([s*.111, 1.709, -.041], [.007, .045, .028], HEAD, 'pad', radius=.0025)
        for j in range(3):
            mesh.block([s*.115, 1.697+j*.006, -.041], [.002, .002, .017], HEAD, 'rubber', radius=0)
        mesh.pipe([[s*.114, 1.721, -.041], [s*.118, 1.721, -.041]], .006, HEAD, 'rubber', sides=8)
        mesh.block([s*.118, 1.721, -.041], [.003, .003, .009], HEAD, 'iron', radius=0, basis=rot(x=.31))
        # Short cable feeds back through the suspension.
        wire = np.array([[106, 1703, -8], [106, 1716, 10], [99, 1727, 18],
                         [91, 1743, 17], [87, 1756, 8]])*[s, 1, 1]
        mesh.pipe(wire*.001, .003, HEAD, 'rubber', sides=5)
    boom = np.array([[-102, 1681, -57], [-86, 1670, -90], [-69, 1655, -127],
                     [-61, 1648, -159], [-51, 1644, -180], [-24, 1646, -187]])*.001
    mesh.pipe(boom, .0031, HEAD, 'gun', sides=4 if lod else 7)
    if not lod:
        mesh.pipe([[-.092, 1.681, -.058], [-.110, 1.681, -.058]], .011, HEAD, 'dark', sides=8)
        mesh.pipe(boom[:2], .0052, HEAD, 'rubber', sides=8)
    mic = np.array([-.023, 1.646, -.187])
    axis = frame([1, .05, -.18], Y)
    if not lod:
        # Wind shield, a short collar and inset grille.
        mesh.loft(mic, [(-.016, .0081, .0081), (-.012, .0097, .0097)],
                  HEAD, 'rail', basis=axis, sides=9, caps=False)
        for i in (-1, 0, 1):
            mesh.panel(mic+axis@[0., .001+.0045*i, .0112], axis[:, 0]*.009,
                       axis[:, 1]*.0021, HEAD, 'gun', 0x111617)
    mesh.loft(mic, [(-.015, .007, .007), (-.01, .011, .011),
                    (.012, .011, .011), (.016, .007, .007)],
              HEAD, 'rubber', basis=axis, sides=5 if lod else 9)


def build_head(mesh, lod):
    mesh.outfit = 'body'
    _face(mesh, lod)
    _eyes(mesh, lod)
    mesh.outfit = 'kit'
    _helmet(mesh, lod)
    _straps(mesh, lod)
    _comms(mesh, lod)
    mesh.outfit = 'body'


def build_cap(mesh, lod):
    """Folded watch cap for the unarmed scout, sharing the same skull."""
    sides = 14 if lod else 40
    a = np.arange(sides)*2*np.pi/sides
    u, v = np.sin(a), np.cos(a)

    def band(r, y, slope):
        return np.stack((87*r*u, y+slope*v, -56-119*r*v), axis=1)

    rows = [band(.976, 1757, 17), band(.99, 1793, 14), band(.85, 1823, 9),
            band(.62, 1845, 6), band(.28, 1856, 2), band(.097, 1858, 0)]
    _crown(mesh, rows[::2] if lod else rows, 'cloth', 0x41484a)
    cuff = [band(.87, 1735, 18), band(1., 1734, 18), band(1.037, 1739, 18),
            band(1.028, 1778, 15), band(1., 1784, 15), band(.958, 1784, 15)]
    mesh.grid(np.array(cuff[::2] if lod else cuff)*.001, HEAD, 'cloth', 0x323c40, wrap=True)
    if not lod:
        # Catch a sliver of light on the folded selvedge. Leather maker's tab.
        hem = [band(1.036, 1774, 15), band(1.036, 1777, 15)]
        mesh.grid(np.array(hem)*.001, HEAD, 'cloth', 0x535856, wrap=True)
        mesh.block([.038, 1.771, -.169], [.034, .022, .005], HEAD, 'boot', 0x895433, basis=rot(y=-.57))
        mesh.block([.04, 1.771, -.172], [.019, .003, .002], HEAD, 'bronze', 0xba956e, radius=0, basis=rot(y=-.57))
