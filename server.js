const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const path = require('path');
const app = express(), server = http.createServer(app);
const io = new Server(server, { cors: { origin: "*" } });
app.use(express.static(path.join(__dirname, 'public')));
const rooms = new Map();
const colors = ['#e84b4b','#42b96b','#54cf70','#f58ac4','#f5d342','#ed5057','#4c9de8','#52c77b'];
function snapshot(room){return [...room.players.values()].map((p,i)=>({...p,host:p.id===room.host,color:colors[i%colors.length]}));}
function code(){return Math.random().toString(36).slice(2,7).toUpperCase();}
function update(code){const r=rooms.get(code);if(r)io.to(code).emit('roomUpdate',{code,mode:r.mode,players:snapshot(r)});}
io.on('connection',socket=>{
 socket.on('createRoom',(data,cb)=>{let c;do{c=code()}while(rooms.has(c));const room={host:socket.id,mode:['free','teams','survival'].includes(data.mode)?data.mode:'free',players:new Map(),running:false};rooms.set(c,room);socket.join(c);room.players.set(socket.id,{id:socket.id,name:data.name,character:data.character,x:.3,y:.65,keys:{}});socket.data.room=c;cb({ok:true,code:c,host:true,mode:room.mode,players:snapshot(room)});update(c);});
 socket.on('joinRoom',(data,cb)=>{const c=(data.code||'').toUpperCase(),r=rooms.get(c);if(!r)return cb({ok:false,error:'No existe esa sala. Comprueba el código.'});if(r.players.size>=16)return cb({ok:false,error:'La sala está completa (16/16).'});if(r.running)return cb({ok:false,error:'La partida ya ha empezado.'});socket.join(c);r.players.set(socket.id,{id:socket.id,name:data.name,character:data.character,x:.5,y:.65,keys:{}});socket.data.room=c;cb({ok:true,code:c,host:false,mode:r.mode,players:snapshot(r)});update(c);});
 socket.on('startGame',({code:c})=>{const r=rooms.get(c);if(!r||r.host!==socket.id)return;r.running=true;io.to(c).emit('gameStarted',{mode:r.mode});});
 socket.on('input',({code:c,keys})=>{const r=rooms.get(c);if(!r||!r.running)return;const p=r.players.get(socket.id);if(!p)return;p.keys=keys||{};if(p.keys.left)p.x=Math.max(.03,p.x-.012);if(p.keys.right)p.x=Math.min(.97,p.x+.012);if(p.keys.jump)p.y=Math.max(.25,p.y-.025);else p.y=Math.min(.68,p.y+.006);io.to(c).emit('playerState',snapshot(r));});
 socket.on('leaveRoom',()=>leave(socket));
 socket.on('disconnect',()=>leave(socket));
 function leave(s){const c=s.data.room,r=rooms.get(c);if(!r)return;r.players.delete(s.id);s.leave(c);delete s.data.room;if(!r.players.size)rooms.delete(c);else{if(r.host===s.id)r.host=r.players.keys().next().value;update(c);}}
});
const PORT=process.env.PORT||3000;server.listen(PORT,()=>console.log('Smash server en http://localhost:'+PORT));
