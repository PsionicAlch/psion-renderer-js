export class Vec3 {
  constructor(public x = 0, public y = 0, public z = 0) {}

  add(other: Vec3): this {
    this.x += other.x;
    this.y += other.y;
    this.z += other.z;

    return this;
  }

  addScalar(scalar: number): this {
    this.x += scalar;
    this.y += scalar;
    this.z += scalar;

    return this;
  }

  sub(other: Vec3): this {
    this.x -= other.x;
    this.y -= other.y;
    this.z -= other.z;

    return this;
  }

  subScalar(scalar: number): this {
    this.x -= scalar;
    this.y -= scalar;
    this.z -= scalar;

    return this;
  }

  scale(other: Vec3): this {
    this.x *= other.x;
    this.y *= other.y;
    this.z *= other.z;

    return this;
  }

  scaleScalar(scalar: number): this {
    this.x *= scalar;
    this.y *= scalar;
    this.z *= scalar;

    return this;
  }

  dot(other: Vec3): number {
    return this.x * other.x + this.y * other.y + this.z * other.z;
  }

  cross(other: Vec3): this {
    const { x, y, z } = this;
    this.x = y * other.z - z * other.y;
    this.y = z * other.x - x * other.z;
    this.z = x * other.y - y * other.x;

    return this;
  }

  length(): number {
    return Math.sqrt(this.lengthSq());
  }

  lengthSq(): number {
    return this.x * this.x + this.y * this.y + this.z * this.z;
  }
  
  normalize(): this {
    let len = this.length();
    if (len > 0) len = 1 / len;

    this.x *= len;
    this.y *= len;
    this.z *= len;

    return this;
  }

  clone(): Vec3 {
    return new Vec3(this.x, this.y, this.z);
  }

  copy(other: Vec3): this {
    this.x = other.x;
    this.y = other.y;
    this.z = other.z;

    return this;
  }
}
