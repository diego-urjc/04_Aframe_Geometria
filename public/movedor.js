AFRAME.registerComponent('movedor', {

    schema: {
        periodo: { type: 'number', default: 1000 },
        movimiento: { type: 'vec3', default: { x: 0, y: 0, z: 0 } }
    },

    dependencies: ['geometry', 'material'],
    init: function () {
        // Obtenemos la geometría a partir de la malla de la entidad
        let geometry = this.el.getObject3D('mesh').geometry;
        // Obtenemos el array de posiciones
        let position = geometry.getAttribute('position');


        setInterval(() => {
           
            // Variamos la posición de cada vertice del array de posiciones
            for (let i = 0; i < position.count; i++) {
                let vertex = new THREE.Vector3()
                    .fromBufferAttribute(position, i);
                    vertex.add(this.data.movimiento);
                    position.setXYZ(i, vertex.x, vertex.y, vertex.z); 
                    position.needsUpdate = true;              
            }
        }, this.data.periodo);

        }
    });

