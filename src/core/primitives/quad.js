import Mesh from "../graphics/mesh";

class Quad
{
	static #instance = null;

	#position;
	#rotation;
	#scale;

	constructor(position, rotation, scale)
	{
		if (!Quad.#instance)
			Quad.#instance = new Mesh({
				aPosition: { data: new Float32Array([-1.0, 1.0, -1.0, -1.0, 1.0, -1.0, 1.0, 1.0]), size: 2 },
				aUV: { data: new Float32Array([0.0, 1.0, 0.0, 0.0, 1.0, 0.0, 1.0, 1.0]), size: 2 }
			}, new Uint8Array([0, 1, 2, 2, 3, 0]));

		this.#position = position;
		this.#rotation = rotation;
		this.#scale = scale;
	}

	get position()	{ return this.#position; }
	get rotation()	{ return this.#rotation; }
	get scale()		{ return this.#scale;	 }

	set position(value)	{ this.#position = value; }
	set rotation(value)	{ this.#rotation = value; }
	set scale(value)	{ this.#scale = value;	  }

	draw()
	{
		Quad.#instance.draw();
	}

}

export default Quad;