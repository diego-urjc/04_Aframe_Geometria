
AFRAME.registerComponent('cambiador', {
    dependencies: ['geometry', 'material'],

    schema: {
        periodo: {type: 'number', default: 2000},
        movimiento: {type: 'vec3', default: '0 0 0'}
    },

    init: function () {
        let data = this.data;
        let el = this.el;
        
        let mesh = el.getObject3D('mesh');
        
        mesh.geometry = mesh.geometry.clone();
        
        function randomize () {
            let geometry = el.getObject3D('mesh').geometry;
            let position = geometry.getAttribute('position');
            
            console.log(position.count);  
            
            let randIndex = Math.floor(Math.random() * position.count);
            
            let vertex = new THREE.Vector3()
                .fromBufferAttribute(position, randIndex);  
            
            vertex.x += data.movimiento.x;
            vertex.y += data.movimiento.y;
            vertex.z += data.movimiento.z;

            position.setXYZ(randIndex, vertex.x, vertex.y, vertex.z);                
            position.needsUpdate = true;
        }
        this.interval = setInterval(randomize, data.periodo);
    }
});

   
