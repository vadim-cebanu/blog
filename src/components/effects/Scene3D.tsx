import { useEffect, useRef } from 'react';
import type * as THREE from 'three';
import './Scene3D.css';

export default function Scene3D() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let dispose = () => {};
    let cancelled = false;

    import('three').then((T) => {
      if (cancelled) return;
      const renderer = new T.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance' });
      renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
      const scene = new T.Scene();
      scene.fog = new T.FogExp2(0x0a0a0f, 0.028);
      const camera = new T.PerspectiveCamera(60, 1, 0.1, 220);

      const green = 0x00ff41, cyan = 0x00e3fd, amber = 0xffaa00;

      // ---- helpers ----
      const mat = (color: number, opacity = 0.8) => new T.LineBasicMaterial({ color, transparent: true, opacity });
      const edges = (geo: THREE.BufferGeometry, color: number, opacity?: number) =>
        new T.LineSegments(new T.EdgesGeometry(geo), mat(color, opacity));
      const poly = (pts: number[][], color: number) => {
        const v: number[] = [];
        for (let i = 0; i < pts.length - 1; i++) v.push(...pts[i], 0, ...pts[i + 1], 0);
        const g = new T.BufferGeometry();
        g.setAttribute('position', new T.Float32BufferAttribute(v, 3));
        return new T.LineSegments(g, mat(color));
      };

      // 1) Git graph – branches, merges and commits
      const gitGraph = new T.Group();
      const lineMat = (c: number) => new T.LineBasicMaterial({ color: c });
      const nodeGeo = new T.SphereGeometry(0.18, 8, 8);

      const mainPts = [new T.Vector3(0, -2.8, 0), new T.Vector3(0, 2.8, 0)];
      const mainLine = new T.Line(new T.BufferGeometry().setFromPoints(mainPts), lineMat(green));
      gitGraph.add(mainLine);

      const featPts = [new T.Vector3(2.2, -0.5, 0), new T.Vector3(2.2, 3, 0)];
      const featLine = new T.Line(new T.BufferGeometry().setFromPoints(featPts), lineMat(cyan));
      gitGraph.add(featLine);

      const mergePts = [new T.Vector3(2.2, 1.4, 0), new T.Vector3(0, 1.4, 0)];
      const mergeLine = new T.Line(new T.BufferGeometry().setFromPoints(mergePts), lineMat(amber));
      gitGraph.add(mergeLine);

      const commits: [number, number][] = [
        [0, -2.8], [0, -1.6], [0, -0.4], [0, 0.8], [0, 1.4], [0, 2.2],
        [2.2, -0.5], [2.2, 0.6], [2.2, 1.4], [2.2, 2.4],
      ];
      commits.forEach(([x, y]) => {
        const n = new T.Mesh(nodeGeo, new T.MeshBasicMaterial({ color: y === 1.4 && x === 0 ? amber : green }));
        n.position.set(x, y, 0);
        gitGraph.add(n);
      });

      // 2) Terminal – code window
      const terminal = new T.Group();
      terminal.add(edges(new T.BoxGeometry(7, 4, 0.2), cyan));
      terminal.add(poly([[-3.5, 1.5], [3.5, 1.5]], cyan));
      [green, amber, 0xff4d4d].forEach((c, i) => {
        const d = new T.Mesh(new T.CircleGeometry(0.12, 12), new T.MeshBasicMaterial({ color: c }));
        d.position.set(-3.1 + i * 0.35, 1.75, 0.11);
        terminal.add(d);
      });
      [[-3, 0.8, 3.2], [-3, 0.2, 2], [-3, -0.4, 4.4], [-3, -1.0, 1.2]].forEach(([x, y, w], i) => {
        const l = poly([[x + 0.5, y], [x + 0.5 + w, y]], i === 3 ? green : cyan);
        l.position.z = 0.11;
        terminal.add(l);
        const chev = poly([[x, y + 0.14], [x + 0.28, y], [x, y - 0.14]], green);
        chev.position.z = 0.11;
        terminal.add(chev);
      });
      const code = new T.Group();
      code.add(poly([[-1.1, 1], [-2.1, 0], [-1.1, -1]], green), poly([[1.1, 1], [2.1, 0], [1.1, -1]], green), poly([[0.4, 1.2], [-0.4, -1.2]], amber));
      code.position.set(5.5, 3.5, 1.5);
      code.scale.setScalar(0.9);
      terminal.add(code);

      // 3) Database – classic stacked cylinders
      const database = new T.Group();
      for (let i = 0; i < 3; i++) {
        const cyl = new T.Mesh(
          new T.CylinderGeometry(2.2, 2.2, 0.65, 32),
          new T.MeshBasicMaterial({ color: i === 1 ? cyan : green, wireframe: true })
        );
        cyl.position.y = (i - 1) * 0.72;
        database.add(cyl);
      }
      const lidGeo = new T.CylinderGeometry(2.2, 2.2, 0.08, 32);
      const topLid = new T.Mesh(lidGeo, new T.MeshBasicMaterial({ color: green, wireframe: true }));
      topLid.position.y = 1.16;
      database.add(topLid);
      const botLid = new T.Mesh(lidGeo, new T.MeshBasicMaterial({ color: green, wireframe: true }));
      botLid.position.y = -1.16;
      database.add(botLid);

      // 4) Processor / Chip – pins and core
      const cpu = new T.Group();
      cpu.add(new T.Mesh(new T.BoxGeometry(4.2, 4.2, 0.35), new T.MeshBasicMaterial({ color: cyan, wireframe: true })));
      cpu.add(new T.Mesh(new T.BoxGeometry(2.4, 2.4, 0.4), new T.MeshBasicMaterial({ color: green, wireframe: true })));
      const pinGeo = new T.BoxGeometry(0.18, 0.18, 0.55);
      const pinMat = new T.MeshBasicMaterial({ color: amber });
      for (let i = 0; i < 9; i++) {
        const o = -1.8 + i * 0.45;
        // top
        let p = new T.Mesh(pinGeo, pinMat); p.position.set(o, 2.1, 0.3); cpu.add(p);
        // bottom
        p = new T.Mesh(pinGeo, pinMat); p.position.set(o, -2.1, 0.3); cpu.add(p);
        // left
        p = new T.Mesh(pinGeo, pinMat); p.position.set(-2.1, o, 0.3); cpu.add(p);
        // right
        p = new T.Mesh(pinGeo, pinMat); p.position.set(2.1, o, 0.3); cpu.add(p);
      }

      // 5) Bug – stylized insect for debugging
      const bug = new T.Group();
      const body = new T.Mesh(new T.SphereGeometry(1.3, 16, 12), new T.MeshBasicMaterial({ color: green, wireframe: true }));
      body.scale.y = 0.65;
      bug.add(body);

      const head = new T.Mesh(new T.SphereGeometry(0.75, 12, 10), new T.MeshBasicMaterial({ color: green, wireframe: true }));
      head.position.set(0, 1.0, 0.35);
      bug.add(head);

      const eyeGeo = new T.SphereGeometry(0.16, 8, 8);
      const eyeMat = new T.MeshBasicMaterial({ color: amber });
      [-0.28, 0.28].forEach(x => {
        const eye = new T.Mesh(eyeGeo, eyeMat);
        eye.position.set(x, 1.2, 0.85);
        bug.add(eye);
      });

      const antGeo = new T.CylinderGeometry(0.04, 0.04, 1.3);
      [-0.32, 0.32].forEach(x => {
        const ant = new T.Mesh(antGeo, new T.MeshBasicMaterial({ color: cyan, wireframe: true }));
        ant.position.set(x, 1.9, 0.2);
        ant.rotation.z = x > 0 ? -0.45 : 0.45;
        ant.rotation.x = 0.35;
        bug.add(ant);
      });

      const wingGeo = new T.PlaneGeometry(1.8, 0.9);
      [-1, 1].forEach(s => {
        const wing = new T.Mesh(wingGeo, new T.MeshBasicMaterial({ color: green, wireframe: true, side: T.DoubleSide }));
        wing.position.set(s * 1.3, 0.3, -0.35);
        wing.rotation.y = s * 0.55;
        wing.rotation.x = -0.25;
        bug.add(wing);
      });

      const legGeo = new T.CylinderGeometry(0.05, 0.05, 1.4);
      for (let i = 0; i < 3; i++) {
        const y = -0.3 + i * 0.55;
        [-1, 1].forEach(s => {
          const leg = new T.Mesh(legGeo, new T.MeshBasicMaterial({ color: cyan, wireframe: true }));
          leg.position.set(s * 1.5, y, 0);
          leg.rotation.z = s * 0.9;
          bug.add(leg);
        });
      }

      // 6) Cloud Upload – procedural cloud with an up arrow
      const cloud = new T.Group();
      const puffGeo = new T.SphereGeometry(1.3, 12, 10);
      const puffMat = new T.MeshBasicMaterial({ color: cyan, wireframe: true, transparent: true, opacity: 0.9 });
      const puffPos = [
        [0, 0, 0], [1.2, 0.05, 0], [-1.2, 0.05, 0],
        [0.6, 0.85, 0], [-0.6, 0.85, 0], [0, 1.1, 0],
      ] as const;
      puffPos.forEach(([x, y, z]) => {
        const puff = new T.Mesh(puffGeo, puffMat);
        puff.position.set(x, y, z);
        cloud.add(puff);
      });

      const upShaft = new T.Mesh(new T.CylinderGeometry(0.14, 0.14, 1.5), new T.MeshBasicMaterial({ color: green }));
      upShaft.position.y = -1.3;
      cloud.add(upShaft);

      const upHead = new T.Mesh(new T.ConeGeometry(0.38, 0.8, 8), new T.MeshBasicMaterial({ color: green, wireframe: true }));
      upHead.position.y = -0.5;
      cloud.add(upHead);

      // ---- placement in the scene ----
      const shapes: { m: THREE.Object3D; pos: number[]; spin: number }[] = [
        // { m: gitGraph, pos: [3.5, 0.5, -10], spin: 0.2 },
        // { m: terminal, pos: [-3.5, 0.5, -34], spin: 0 },
        // { m: database, pos: [4, 0, -58], spin: 0.4 },
        // { m: cpu, pos: [-3.5, 0, -82], spin: 0.25 },
        // { m: bug, pos: [3.5, 0, -106], spin: 0.5 },
        // { m: cloud, pos: [0, 0, -130], spin: 0.3 },
      ];
      shapes.forEach(({ m, pos }) => { m.position.set(pos[0], pos[1], pos[2]); scene.add(m); });

      // particle field
      const N = 1800;
      const arr = new Float32Array(N * 3);
      for (let i = 0; i < N; i++) {
        arr[i * 3] = (Math.random() - 0.5) * 60;
        arr[i * 3 + 1] = (Math.random() - 0.5) * 40;
        arr[i * 3 + 2] = -Math.random() * 150 + 10;
      }
      const pg = new T.BufferGeometry();
      pg.setAttribute('position', new T.BufferAttribute(arr, 3));
      const pts = new T.Points(pg, new T.PointsMaterial({ color: green, size: 0.08, transparent: true, opacity: 0.8 }));
      scene.add(pts);

      // floor grid
      const grid = new T.GridHelper(200, 100, cyan, cyan);
      grid.position.set(0, -8, -60);
      (grid.material as THREE.Material).transparent = true;
      (grid.material as THREE.Material).opacity = 0.25;
      scene.add(grid);

      // ---- 3D labels with the section names ----
      // id = id of the element on the page (<section id="skills">), label = displayed text
      const SECTIONS = [
  { id: 'hero', label: '> home' },
  { id: 'skills', label: '> skills' },
  { id: 'projects', label: '> projects' },
  { id: 'certs', label: '> credentials' },
  { id: 'contact', label: '> contacts' },
];
      type Label = {
        el: HTMLElement; group: THREE.Group; fill: THREE.MeshBasicMaterial;
        line: THREE.LineBasicMaterial; cursor: THREE.Mesh; p: number; baseY: number;
      };
      const labels: Label[] = [];
      // same formula as in tick() -> where the camera is at a given progress
      const camAt = (p: number) => ({ x: Math.sin(p * 6) * 2, y: Math.cos(p * 4) * 1.2, z: 8 - p * 138 });

      // the label sits 9 units in front of the camera exactly when the section reaches the top of the screen
      const placeLabels = () => {
        const max = document.documentElement.scrollHeight - innerHeight;
        labels.forEach((l) => {
          const top = l.el.getBoundingClientRect().top + scrollY;
          l.p = max > 0 ? Math.min(Math.max(top / max, 0), 1) : 0;
          const c = camAt(l.p);
          l.baseY = c.y + 1;
          l.group.position.set(c.x, l.baseY, c.z - 9);
          l.group.rotation.z = l.p * 0.6; // compensates the camera rotation so the text looks straight
          l.group.scale.setScalar(Math.min(1, camera.aspect * 0.9)); // smaller on mobile
        });
        labels.sort((a, b) => a.p - b.p);
      };

      Promise.all([
        import('three/examples/jsm/loaders/FontLoader.js'),
        import('three/examples/jsm/geometries/TextGeometry.js'),
      ]).then(([{ FontLoader }, { TextGeometry }]) => {
        if (cancelled) return;
        new FontLoader().load(import.meta.env.BASE_URL + 'fonts/droid_sans_mono_regular.typeface.json', (font) => {
          if (cancelled) return;
          SECTIONS.forEach(({ id, label }) => {
            const el = document.getElementById(id);
            if (!el) return;
            const geo = new TextGeometry(label, { font, size: 0.8, depth: 0.12, curveSegments: 4 });
            geo.center();
            geo.computeBoundingBox();
            const group = new T.Group();
            const fill = new T.MeshBasicMaterial({ color: green, transparent: true, opacity: 0.08 });
            group.add(new T.Mesh(geo, fill));
            const outline = new T.LineSegments(new T.EdgesGeometry(geo, 30), mat(green, 0.35));
            group.add(outline);
            const cursor = new T.Mesh(new T.BoxGeometry(0.45, 0.8, 0.12), new T.MeshBasicMaterial({ color: green }));
            cursor.position.set(geo.boundingBox!.max.x + 0.4, 0, 0);
            group.add(cursor);
            scene.add(group);
            labels.push({ el, group, fill, line: outline.material as THREE.LineBasicMaterial, cursor, p: 0, baseY: 0 });
          });
          placeLabels();
        });
      });

      // if the page height changes (images loaded etc.), recalculate the positions
      const ro = new ResizeObserver(() => placeLabels());
      ro.observe(document.body);

      // ---- events & loop ----
      const resize = () => {
        renderer.setSize(innerWidth, innerHeight, false);
        camera.aspect = innerWidth / innerHeight;
        camera.updateProjectionMatrix();
        placeLabels();
      };
      resize();
      addEventListener('resize', resize);

      let mx = 0, my = 0;
      const onMove = (e: PointerEvent) => { mx = e.clientX / innerWidth - 0.5; my = e.clientY / innerHeight - 0.5; };
      addEventListener('pointermove', onMove, { passive: true });

      let progress = 0, smooth = 0, raf = 0, last = performance.now();
      const onScroll = () => {
        const max = document.documentElement.scrollHeight - innerHeight;
        progress = max > 0 ? scrollY / max : 0;
      };
      onScroll();
      addEventListener('scroll', onScroll, { passive: true });

      const tick = (now: number) => {
        raf = requestAnimationFrame(tick);
        const dt = Math.min((now - last) / 1000, 0.05);
        last = now;
        smooth += (progress - smooth) * (1 - Math.exp(-dt * 6));
        camera.position.set(Math.sin(smooth * 6) * 2 + mx * 2, Math.cos(smooth * 4) * 1.2 - my * 1.5, 8 - smooth * 138);
        camera.rotation.set(-my * 0.08, -mx * 0.1 - Math.sin(smooth * 6) * 0.08, smooth * 0.6);
        const t = now / 1000;
        shapes.forEach(({ m, spin }, i) => {
          m.rotation.y = spin ? t * spin * 0.6 + i : Math.sin(t * 0.5) * 0.35 - 0.3;
          m.rotation.x = Math.sin(t * 0.4 + i) * 0.12;
        });
        pts.rotation.z = smooth * 0.5;

        // active section: the text lights up and the cursor blinks like in a terminal
        let active = -1;
        labels.forEach((l, i) => { if (smooth >= l.p - 0.03) active = i; });
        labels.forEach((l, i) => {
          const on = i === active;
          l.fill.opacity += ((on ? 0.35 : 0.08) - l.fill.opacity) * 0.1;
          l.line.opacity += ((on ? 1 : 0.35) - l.line.opacity) * 0.1;
          l.cursor.visible = on && t % 1 < 0.5;
          l.group.position.y = l.baseY + Math.sin(t * 1.2 + i) * 0.08;
        });
        renderer.render(scene, camera);
      };
      const onVis = () => {
        cancelAnimationFrame(raf);
        if (!document.hidden) { last = performance.now(); raf = requestAnimationFrame(tick); }
      };
      document.addEventListener('visibilitychange', onVis);
      raf = requestAnimationFrame(tick);

      dispose = () => {
        cancelAnimationFrame(raf);
        removeEventListener('resize', resize);
        removeEventListener('pointermove', onMove);
        removeEventListener('scroll', onScroll);
        document.removeEventListener('visibilitychange', onVis);
        ro.disconnect();
        scene.traverse((o) => {
          const x = o as THREE.Mesh;
          x.geometry?.dispose();
          const mat = x.material as THREE.Material | THREE.Material[] | undefined;
          (Array.isArray(mat) ? mat : mat ? [mat] : []).forEach((mm) => mm.dispose());
        });
        renderer.dispose();
      };
    });

    return () => { cancelled = true; dispose(); };
  }, []);

  return <canvas ref={ref} className="scene3d" aria-hidden="true" />;
}