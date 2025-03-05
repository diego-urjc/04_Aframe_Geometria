AFRAME.registerComponent('cambiador', {
    dependencies: ['geometry', 'material'],

    schema: {
        periodo: { type: 'number', default: 1000 },
        movimiento: { type: 'vec3', default: { x: 0, y: 0, z: 0 } }
    },

    init: function () {
        let geometry = this.el.getObject3D('mesh')?.geometry;
        if (!geometry) return;

        let position = geometry.getAttribute('position');

        setInterval(() => {
            // Elegir un índice aleatorio
            let indiceAleatorio = Math.floor(Math.random() * position.count);
            console.log("Índice modificado:", indiceAleatorio);

            let vertex = new THREE.Vector3().fromBufferAttribute(position, indiceAleatorio);

            vertex.add(this.data.movimiento);

            // Actualizar la posición del vértice en la geometría
            position.setXYZ(indiceAleatorio, vertex.x, vertex.y, vertex.z);
            position.needsUpdate = true; 

        }, this.data.periodo); // 
    }
});
