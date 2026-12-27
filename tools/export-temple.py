"""Rebuild the Three.js temple with Blender 5.2 in background mode.

    blender --background --factory-startup --python-exit-code 1 --python tools/export-temple.py
"""

from pathlib import Path
from runpy import run_path

import bpy


ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / 'public' / 'art' / 'temple.glb'

# Combine tints that share a surface response into one indexed draw. These are
# real-time art choices, independent of the Cycles teaching renders.
# Name: metallic, roughness, two-sided.
FINISHES = {
    'Masonry': (0, 0.86, False),
    'Bronze': (0.78, 0.42, False),
    'Foliage': (0, 0.78, True),
    'Backdrop': (0, 1, False),
    'Blade': (0.81, 0.21, False),
    'Fuller': (0.73, 0.32, False),
    'Gilt': (0.86, 0.27, False),
    'Grip': (0, 0.65, False),
    'Inlay': (0.26, 0.18, False),
    'Gem': (0, 0.12, False),
    'Pennants': (0, 0.82, True),
}


def finishes(source, sword):
    if sword:
        return {
            source['bright']: 'Blade',
            source['steel']: 'Fuller',
            source['gilt']: 'Gilt',
            source['gold']: 'Gilt',
            source['bronze']: 'Bronze',
            source['leather']: 'Grip',
            source['azure']: 'Inlay',
            source['gem']: 'Gem',
            source['ruby']: 'Pennants',
            source['red']: 'Pennants',
        }
    return {
        **dict.fromkeys(source['stone'] + [source['dark']], 'Masonry'),
        **dict.fromkeys(source['grass'] + [source[k] for k in ('trunk', 'gold', 'gilt', 'bright')], 'Foliage'),
        **dict.fromkeys(source['cloud'], 'Backdrop'),
        source['bronze']: 'Bronze',
    }


def material(name, gem_color):
    metal, rough, two_sided = FINISHES[name]
    mat = bpy.data.materials.new(name)
    mat.use_backface_culling = not two_sided
    nodes = mat.node_tree.nodes
    inputs = nodes.get('Principled BSDF').inputs
    inputs['Metallic'].default_value = metal
    inputs['Roughness'].default_value = rough
    if name == 'Gem':
        inputs['Emission Color'].default_value = (*gem_color, 1)
        inputs['Emission Strength'].default_value = 3
    tint = nodes.new('ShaderNodeVertexColor')
    tint.layer_name = 'Tint'
    mat.node_tree.links.new(tint.outputs['Color'], inputs['Base Color'])
    return mat


def collect(source):
    batches = {name: ({}, []) for name in FINISHES}
    graph = bpy.context.evaluated_depsgraph_get()
    for obj in bpy.context.scene.objects:
        if obj.type != 'MESH':
            continue
        assignment = finishes(source, obj.name.startswith('Sword'))
        # Evaluated topology includes the real two-segment bevels.
        mesh = obj.evaluated_get(graph).data
        mesh.calc_loop_triangles()
        coords = [tuple(vertex.co) for vertex in mesh.vertices]
        for tri in mesh.loop_triangles:
            if tri.area <= 1e-10:
                # The distant pines are rings with all top vertices at one apex.
                continue
            tint = tri.material_index
            vertices, faces = batches[assignment[tint]]
            face = tuple(vertices.setdefault((coords[i], tint), len(vertices)) for i in tri.vertices)
            faces.append(face)
    return batches


def write_glb():
    source = run_path(str(ROOT / 'tools' / 'ruins.py'), init_globals={'TEMPLE_EXPORT': True})
    # Preserve the linear palette. Only the sky layers have HDR emission colors,
    # so retain their hue while fitting them into glTF's reflectance range.
    palette = [tuple(v / max(1, *rgb) for v in rgb) + (1,) for rgb in source['palette']]
    batches = collect(source)
    bpy.ops.object.select_all(action='DESELECT')
    for name, (vertices, faces) in batches.items():
        if not faces:
            raise ValueError(f'No faces for {name}')
        data = bpy.data.meshes.new(name)
        data.from_pydata([xyz for xyz, _ in vertices], [], faces)
        tint = data.color_attributes.new(name='Tint', type='FLOAT_COLOR', domain='POINT')
        tint.data.foreach_set('color', [v for _, i in vertices for v in palette[i]])
        data.materials.append(material(name, source['palette'][source['gem']]))
        obj = bpy.data.objects.new(name, data)
        bpy.context.scene.collection.objects.link(obj)
        obj.select_set(True)
        print(f'{name}: {len(vertices)} vertices, {len(faces)} triangles')
    # glTF without NORMAL uses flat shading. Shared positions keep the asset
    # small while preserving hard edges on the cut stone and beveled metal.
    result = bpy.ops.export_scene.gltf(
        filepath=str(OUTPUT), export_format='GLB', use_selection=True,
        export_yup=True, export_animations=False, export_normals=False,
        export_texcoords=False, export_vertex_color='MATERIAL',
        export_lights=False, export_cameras=False, export_extras=False,
    )
    if result != {'FINISHED'}:
        raise RuntimeError(f'glTF export failed: {result}')


if __name__ == '__main__':
    write_glb()
