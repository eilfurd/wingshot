import Context from "../context";

class Shader
{
	/** @type {WebGL2RenderingContext} */
	#gl;
	#program;

	constructor(vertSrc, fragSrc)
	{
		this.#gl = Context.get();

		const vertShader = this.#createShader(this.#gl.VERTEX_SHADER, vertSrc);
		const fragShader = this.#createShader(this.#gl.FRAGMENT_SHADER, fragSrc);
		this.#program = this.#createProgram(vertShader, fragShader);
	}

	bind()
	{
		this.#gl.useProgram(this.#program);
	}

	unbind()
	{
		this.#gl.useProgram(null);
	}

	delete()
	{
		this.#gl.deleteProgram(this.#program);
	}

	#createShader(type, src)
	{
		const shader = this.#gl.createShader(type);
		this.#gl.shaderSource(shader, src);
		this.#gl.compileShader(shader);

		if (!this.#gl.getShaderParameter(shader, this.#gl.COMPILE_STATUS)) {
			const info = this.#gl.getShaderInfoLog(shader);
			this.#gl.deleteShader(shader);
			throw new Error(`${type == this.#gl.VERTEX_SHADER ? "Vertex" : "Fragment"} Shader Compilation Error: ` + info);
		}

		return shader;
	}

	#createProgram(vertShader, fragShader)
	{
		const program = this.#gl.createProgram();
		this.#gl.attachShader(program, vertShader);
		this.#gl.attachShader(program, fragShader);
		this.#gl.linkProgram(program);

		this.#gl.detachShader(program, vertShader);
		this.#gl.deleteShader(vertShader);

		this.#gl.detachShader(program, fragShader);
		this.#gl.deleteShader(fragShader);

		if (!this.#gl.getProgramParameter(program, this.#gl.LINK_STATUS))
			{
			const info = this.#gl.getProgramInfoLog(program);
			this.#gl.deleteProgram(program);
			throw new Error("Program Linking Error: " + info);
		}
		return program;
	}
}

export default Shader;