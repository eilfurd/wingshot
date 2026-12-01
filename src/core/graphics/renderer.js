import Context from "../context";
import Shader from "./shader";

class Renderer
{
	static #shader;

	static init()
	{
		/** @type {WebGL2RenderingContext} */
		const gl = Context.get();

		const vertSrc =
		`#version 300 es

        in vec2 aPos;

        void main()
        {
            gl_Position = vec4(aPos, 0.0, 1.0);
        }`;

		const fragSrc =
		`#version 300 es
        precision mediump float;

        out vec4 fragColor;

        void main()
        {
            fragColor = vec4(1.0);
        }`;

		Renderer.#shader = Shader(vertSrc, fragSrc);
	}
}

export default Renderer;