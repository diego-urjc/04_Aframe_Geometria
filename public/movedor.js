AFRAME.registerComponent('movedor', {
    schema: {
        periodo: { type: 'number', default: 1000 }, //parametro
        movimiento: { type: 'vec3', default: { x: 0, y: 0, z: 0 } }
    },

    init: function () {
        let data = this.data;
        let el = this.el;

        function moveEntity() {
            let position = el.object3D.position;
            position.x += data.movimiento.x;
            position.y += data.movimiento.y;
            position.z += data.movimiento.z;
        }

        setInterval(moveEntity, data.periodo);
    }
});
