import { useEffect, useRef, useState } from 'react';
import p5 from 'p5';

interface FlowerCreatorProps {
  onFlowersCreated?: (count: number) => void;
  onReplay?: () => void; // Keeping this in the interface just in case, but won't use it for this button
}

const CONFIG = {
  MIN_PETALS: 5,
  MAX_PETALS: 18,
  MIN_SCALE: 0.2,
  MAX_SCALE: 2.5,
  MIN_BLOOM_SPEED: 0.05,
  MAX_BLOOM_SPEED: 0.15,
  STEM_WIDTH: 5,
  MIN_SCALE_FOR_STEM: 0.1,
};

const FLOWER_TYPES = {
  DAISY: 'daisy',
  ROSE: 'rose',
  SUNFLOWER: 'sunflower',
  TULIP: 'tulip',
  CHERRY_BLOSSOM: 'cherry_blossom',
};

const STEM_COLORS = [
  [100, 200, 100], [150, 200, 100], [120, 180, 80],
  [180, 220, 100], [200, 220, 150],
];

const CENTER_COLORS = [
  [255, 215, 100], [255, 180, 100], [200, 150, 100],
  [210, 150, 120], [240, 200, 150], [255, 240, 200],
];

const PETAL_COLORS = [
  [255, 200, 220], [200, 255, 200], [255, 255, 180],
  [230, 200, 255], [255, 220, 150], [220, 255, 255],
  [255, 180, 150], [255, 150, 200], [255, 255, 150],
  [180, 255, 180], [255, 240, 200], [150, 220, 255],
];

class Flower {
  x: number;
  y: number;
  type: string;
  numPetals: number;
  petalColor: number[];
  stemColor: number[];
  centerColor: number[];
  targetScale: number;
  currentScale: number;
  bloomSpeed: number;
  rotation: number;
  petalSizes: any;
  isWilting: boolean;

  constructor(x: number, y: number, type: string, numPetals: number, petalColor: number[], stemColor: number[], centerColor: number[], targetScale: number, bloomSpeed: number) {
    this.x = x;
    this.y = y;
    this.type = type;
    this.numPetals = numPetals;
    this.petalColor = petalColor;
    this.stemColor = stemColor;
    this.centerColor = centerColor;
    this.targetScale = targetScale;
    this.currentScale = 0;
    this.bloomSpeed = bloomSpeed;
    this.rotation = Math.random() * 360;
    this.petalSizes = this.getSymmetricPetalSizes();
    this.isWilting = false;
  }

  getSymmetricPetalSizes() {
    const baseOuter = Math.random() * 10 + 35;
    const baseInner = Math.random() * 4 + 18;
    const baseOuterDistance = Math.random() * 4 + 38;
    const baseInnerDistance = Math.random() * 4 + 20;

    return {
      outer: baseOuter,
      inner: baseInner,
      outerDistance: baseOuterDistance,
      innerDistance: baseInnerDistance,
    };
  }

  bloom() {
    if (this.isWilting) {
      this.currentScale -= this.bloomSpeed * 1.5;
      if (this.currentScale < 0) this.currentScale = 0;
    } else {
      this.currentScale += (this.targetScale - this.currentScale) * this.bloomSpeed;
    }
  }

  display(p: p5) {
    if (this.currentScale <= 0.01 && this.isWilting) return;

    p.push();
    p.translate(this.x, this.y);
    this.drawStem(p);
    this.drawFlowerHead(p);
    p.pop();
  }

  drawStem(p: p5) {
    if (this.currentScale > CONFIG.MIN_SCALE_FOR_STEM) {
      p.stroke(...this.stemColor);
      p.strokeWeight(CONFIG.STEM_WIDTH * this.currentScale);
      p.line(0, 0, 0, 150);
    }
  }

  drawFlowerHead(p: p5) {
    p.noStroke();
    p.scale(this.currentScale);
    p.rotate(this.rotation);

    switch (this.type) {
      case FLOWER_TYPES.DAISY: this.drawDaisyPetals(p); break;
      case FLOWER_TYPES.ROSE: this.drawRosePetals(p); break;
      case FLOWER_TYPES.SUNFLOWER: this.drawSunflowerPetals(p); break;
      case FLOWER_TYPES.TULIP: this.drawTulipPetals(p); break;
      case FLOWER_TYPES.CHERRY_BLOSSOM: this.drawCherryBlossomPetals(p); break;
      default: this.drawDefaultPetals(p);
    }
    this.drawCenter(p);
  }

  drawDaisyPetals(p: p5) {
    p.push(); p.fill(...this.petalColor);
    for (let i = 0; i < this.numPetals; i++) {
      p.rotate(360 / this.numPetals);
      p.ellipse(0, -this.petalSizes.outerDistance, this.petalSizes.outer * 0.7, this.petalSizes.outer * 1.5);
    }
    p.pop();
  }
  drawRosePetals(p: p5) {
    for (let layer = 0; layer < 3; layer++) {
      p.push();
      const r = Math.max(0, this.petalColor[0] - layer * 20);
      const g = Math.max(0, this.petalColor[1] - layer * 15);
      const b = Math.max(0, this.petalColor[2] - layer * 10);
      p.fill(r, g, b);
      for (let i = 0; i < this.numPetals; i++) {
        p.rotate(360 / this.numPetals);
        p.ellipse(0, -(this.petalSizes.outerDistance - layer * 12), this.petalSizes.outer - layer * 8, this.petalSizes.outer - layer * 8);
      }
      p.pop();
    }
  }
  drawSunflowerPetals(p: p5) {
    p.push(); p.fill(...this.petalColor);
    for (let i = 0; i < this.numPetals; i++) {
      p.rotate(360 / this.numPetals);
      p.ellipse(0, -this.petalSizes.outerDistance, this.petalSizes.outer * 0.5, this.petalSizes.outer * 2);
    }
    p.pop();
  }
  drawTulipPetals(p: p5) {
    p.push(); p.fill(...this.petalColor);
    for (let i = 0; i < 6; i++) { p.rotate(60); p.ellipse(0, -25, 20, 35); }
    p.pop();
  }
  drawCherryBlossomPetals(p: p5) {
    p.push(); p.fill(...this.petalColor);
    for (let i = 0; i < 5; i++) {
      p.rotate(72); p.beginShape(); p.vertex(0, -30);
      p.bezierVertex(-8, -35, -15, -25, -10, -15);
      p.bezierVertex(-5, -20, 5, -20, 10, -15);
      p.bezierVertex(15, -25, 8, -35, 0, -30);
      p.endShape(p.CLOSE);
    }
    p.pop();
  }
  drawDefaultPetals(p: p5) {
    p.push(); p.fill(...this.petalColor);
    for (let i = 0; i < this.numPetals; i++) {
      p.rotate(360 / this.numPetals);
      p.ellipse(0, -this.petalSizes.outerDistance, this.petalSizes.outer, this.petalSizes.outer);
    }
    p.pop();
  }
  drawCenter(p: p5) {
    let centerSize = 25;
    if (this.type === FLOWER_TYPES.SUNFLOWER) centerSize = 35;
    if (this.type === FLOWER_TYPES.ROSE) centerSize = 20;
    if (this.type === FLOWER_TYPES.TULIP) centerSize = 15;
    
    if (this.type === FLOWER_TYPES.SUNFLOWER) {
      this.drawSunflowerCenter(p, centerSize);
    } else {
      p.fill(...this.centerColor);
      p.ellipse(0, 0, centerSize, centerSize);
      if (this.type === FLOWER_TYPES.DAISY) {
        p.fill(255, 255, 255, 100);
        p.ellipse(0, 0, centerSize * 0.6, centerSize * 0.6);
      }
    }
  }
  drawSunflowerCenter(p: p5, size: number) {
    p.fill(...this.centerColor);
    p.ellipse(0, 0, size, size);
    p.fill(139, 69, 19);
    for (let i = 0; i < 20; i++) {
      const angle = i * 18;
      const x = Math.cos(p.radians(angle)) * (size * 0.15);
      const y = Math.sin(p.radians(angle)) * (size * 0.15);
      p.ellipse(x, y, 3, 3);
    }
  }
}

export default function FlowerCreator({ onFlowersCreated }: FlowerCreatorProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const p5Ref = useRef<p5 | null>(null);
  const flowersRef = useRef<Flower[]>([]);
  const previewFlowerRef = useRef<Flower | null>(null);
  const isDraggingRef = useRef(false);
  const dragStartXRef = useRef(0);
  const dragStartYRef = useRef(0);
  const [flowerChoice, setFlowerChoice] = useState('random');
  const flowerChoiceRef = useRef('random');

  useEffect(() => {
    flowerChoiceRef.current = flowerChoice;
  }, [flowerChoice]);

  useEffect(() => {
    const cleanupInterval = setInterval(() => {
      if (flowersRef.current.length > 0) {
        // Only keep flowers that are still visible
        const activeFlowers = flowersRef.current.filter(f => !(f.isWilting && f.currentScale <= 0.01));
        if (activeFlowers.length !== flowersRef.current.length) {
            flowersRef.current = activeFlowers;
            onFlowersCreated?.(flowersRef.current.length);
        }
      }
    }, 500);
    return () => clearInterval(cleanupInterval);
  }, [onFlowersCreated]);

  useEffect(() => {
    if (containerRef.current) containerRef.current.innerHTML = '';

    const sketch = (p: p5) => {
      p.setup = function () {
        if (containerRef.current) {
          p.createCanvas(containerRef.current.clientWidth, containerRef.current.clientHeight);
          p.pixelDensity(1);
          p.angleMode(p.DEGREES);
        }
      };

      p.draw = function () {
        p.background(255);
        flowersRef.current.forEach((flower) => {
          flower.bloom();
          flower.display(p);
        });
        if (isDraggingRef.current && previewFlowerRef.current) {
          previewFlowerRef.current.display(p);
        }
      };

      p.mousePressed = function () {
        if (!containerRef.current) return;
        const mx = p.mouseX;
        const my = p.mouseY;

        if (mx >= 0 && mx <= p.width && my >= 0 && my <= p.height) {
          dragStartXRef.current = mx;
          dragStartYRef.current = my;
          isDraggingRef.current = true;

          let flowerType = flowerChoiceRef.current;
          if (flowerType === 'random') {
             const types = Object.values(FLOWER_TYPES);
             flowerType = types[Math.floor(Math.random() * types.length)];
          }

          const petals = Math.floor(Math.random() * (CONFIG.MAX_PETALS - CONFIG.MIN_PETALS + 1)) + CONFIG.MIN_PETALS;
          const petalColor = PETAL_COLORS[Math.floor(Math.random() * PETAL_COLORS.length)];
          const stemColor = STEM_COLORS[Math.floor(Math.random() * STEM_COLORS.length)];
          const centerColor = CENTER_COLORS[Math.floor(Math.random() * CENTER_COLORS.length)];
          const bloomSpeed = Math.random() * (CONFIG.MAX_BLOOM_SPEED - CONFIG.MIN_BLOOM_SPEED) + CONFIG.MIN_BLOOM_SPEED;

          previewFlowerRef.current = new Flower(mx, my, flowerType, petals, petalColor, stemColor, centerColor, 0.5, bloomSpeed);
          return false;
        }
      };

      p.mouseDragged = function () {
        if (isDraggingRef.current && previewFlowerRef.current) {
          const distance = p.dist(dragStartXRef.current, dragStartYRef.current, p.mouseX, p.mouseY);
          const newScale = p.constrain(distance / 250, 0.2, CONFIG.MAX_SCALE);
          previewFlowerRef.current.targetScale = newScale;
          previewFlowerRef.current.currentScale = newScale;
        }
        return false;
      };

      p.mouseReleased = function () {
        if (isDraggingRef.current && previewFlowerRef.current) {
          flowersRef.current.push(previewFlowerRef.current);
          previewFlowerRef.current = null;
          isDraggingRef.current = false;
          onFlowersCreated?.(flowersRef.current.length);
        }
      };

      p.windowResized = function () {
        if (containerRef.current) {
          p.resizeCanvas(containerRef.current.clientWidth, containerRef.current.clientHeight);
        }
      };
    };

    p5Ref.current = new p5(sketch, containerRef.current!);
    return () => { p5Ref.current?.remove(); };
  }, [onFlowersCreated]);

  const handleSave = () => p5Ref.current?.saveCanvas('my-bouquet', 'png');

  // FIXED: This now clears the flowers from the canvas instead of restarting the site
  const handleLocalClear = () => {
     flowersRef.current.forEach((flower, index) => {
        // Trigger the shrink animation for each flower
        setTimeout(() => { flower.isWilting = true; }, index * 50);
     });
     // Update the flower count to 0 immediately in the UI
     onFlowersCreated?.(0);
  }

  return (
    <div style={{
      width: '100%', height: '100%',
      display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      background: 'transparent', overflow: 'hidden'
    }}>
      <div style={{ marginBottom: '15px', textAlign: 'center', color: 'white', zIndex: 10 }}>
        <h2 style={{ fontFamily: 'serif', fontSize: '2.5rem', margin: '0' }}>Create your bouquet</h2>
        <p style={{ color: '#ffc1e3', margin: '5px 0 15px 0' }}>Tap and drag to grow flowers</p>
        
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          background: 'rgba(255, 255, 255, 0.15)',
          padding: '8px 15px',
          borderRadius: '12px',
          backdropFilter: 'blur(5px)',
          border: '1px solid rgba(255,255,255,0.2)'
        }}>
          <span style={{ marginRight: '10px', fontSize: '0.9rem', fontWeight: 'bold' }}>🌸 Choose Type:</span>
          <select 
            value={flowerChoice}
            onChange={(e) => setFlowerChoice(e.target.value)}
            style={{
              background: 'white',
              border: 'none',
              borderRadius: '6px',
              padding: '4px 8px',
              color: '#4a0e4e',
              cursor: 'pointer',
              fontWeight: '600',
              outline: 'none'
            }}
          >
            <option value="random">Random Mix</option>
            <option value="rose">Rose</option>
            <option value="daisy">Daisy</option>
            <option value="sunflower">Sunflower</option>
            <option value="tulip">Tulip</option>
            <option value="cherry_blossom">Cherry Blossom</option>
          </select>
        </div>
      </div>

      <div
        ref={containerRef}
        style={{
          width: '90%', maxWidth: '1200px', height: '55%',
          backgroundColor: 'white', borderRadius: '20px',
          boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
          overflow: 'hidden', cursor: 'crosshair', position: 'relative',
        }}
      />
      
      <div style={{ display: 'flex', gap: '20px', marginTop: '25px', zIndex: 20 }}>
        <button onClick={handleSave} style={{
            padding: '12px 25px', borderRadius: '25px', border: 'none',
            backgroundColor: 'white', color: '#810551', fontWeight: 'bold',
            cursor: 'pointer', boxShadow: '0 4px 10px rgba(0,0,0,0.2)', fontSize: '1rem',
          }}>Save Bouquet</button>

        <button onClick={handleLocalClear} style={{
            padding: '12px 25px', borderRadius: '25px', border: 'none',
            backgroundColor: '#ff8fab', color: 'white', fontWeight: 'bold',
            cursor: 'pointer', boxShadow: '0 4px 10px rgba(0,0,0,0.2)', fontSize: '1rem',
          }}>Replay the surprise</button>
      </div>
    </div>
  );
}