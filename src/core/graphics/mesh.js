import Context from "../context";

class Mesh
{
	/** @type {WebGL2RenderingContext} */
	#gl;
	#VAO;
	#VBOs;
	#EBO;
	#indexCount;
	#indexType;

	constructor(attributes, indices)
	{
		this.#gl = Context.get();
		
		this.#VAO = this.#gl.createVertexArray();
		this.bind();

		this.#VBOs = new Map();
		Object.entries(attributes).forEach(([name, attribute], index) =>
		{
			const buffer = this.#gl.createBuffer();
			this.#gl.bindBuffer(this.#gl.ARRAY_BUFFER, buffer);
			this.#gl.bufferData(this.#gl.ARRAY_BUFFER, attribute.data, this.#gl.STATIC_DRAW);

			this.#gl.enableVertexAttribArray(index);
			this.#gl.vertexAttribPointer(index, attribute.size, this.#getType(attribute.data), false, 0, 0);

			this.#VBOs.set(name, buffer);
		});

		this.#indexCount = indices.length;
		this.#indexType = this.#getIndexType(indices);

		this.#EBO = this.#gl.createBuffer();
		this.#gl.bindBuffer(this.#gl.ELEMENT_ARRAY_BUFFER, this.#EBO);
		this.#gl.bufferData(this.#gl.ELEMENT_ARRAY_BUFFER, indices, this.#gl.STATIC_DRAW);

		this.unbind();
	}

	draw()
	{
		this.bind();
		this.#gl.drawElements(this.#gl.TRIANGLES, this.#indexCount, this.#indexType, 0);
	}

	bind()
	{
		this.#gl.bindVertexArray(this.#VAO);
	}

	unbind()
	{
		this.#gl.bindVertexArray(null);
	}

	delete()
	{
		this.#VBOs.forEach(buffer => this.#gl.deleteBuffer(buffer));
		this.#VBOs.clear();
		this.#gl.deleteBuffer(this.#EBO);
		this.#gl.deleteVertexArray(this.#VAO);
	}

	#getType(data)
	{
		if (data instanceof Float32Array) return this.#gl.FLOAT;
		if (data instanceof Uint8Array)   return this.#gl.UNSIGNED_BYTE;
		if (data instanceof Int8Array)    return this.#gl.BYTE;
		if (data instanceof Uint16Array)  return this.#gl.UNSIGNED_SHORT;
		if (data instanceof Int16Array)   return this.#gl.SHORT;
		throw new Error("Unsupported attribute data type");
	}

	#getIndexType(indices)
	{
		if (indices instanceof Uint8Array)  return this.#gl.UNSIGNED_BYTE;
		if (indices instanceof Uint16Array) return this.#gl.UNSIGNED_SHORT;
		if (indices instanceof Uint32Array) return this.#gl.UNSIGNED_INT;
		throw new Error("Indices must be Uint8Array, Uint16Array or Uint32Array");
	}
}

export default Mesh;