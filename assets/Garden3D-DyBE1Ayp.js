const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./realLook-BPa6i5FO.js","./index-B44TTKn7.js","./plantlook-BXd5pg9u.js","./index-CJbqJKvW.css","./tier-Dfakhk_U.js"])))=>i.map(i=>d[i]);
import{R as e,V as t,W as n,a as r,o as i,u as a}from"./plantlook-BXd5pg9u.js";import{$ as o,C as s,D as c,E as l,F as u,G as d,K as f,L as p,M as m,N as h,O as g,P as _,Q as v,R as y,S as b,T as x,Y as S,Z as ee,_ as te,b as ne,et as C,f as w,g as T,h as re,j as E,l as ie,n as ae,p as D,q as O,u as oe,w as se,x as ce,z as le}from"./index-B44TTKn7.js";import{$ as ue,At as de,B as k,Bt as fe,D as pe,Dt as me,E as he,Et as A,F as ge,Ft as _e,G as j,I as M,It as ve,L as ye,M as N,Mt as be,N as xe,Nt as P,Ot as Se,Pt as Ce,Q as we,Rt as F,St as Te,U as Ee,W as De,Z as Oe,_ as ke,_t as Ae,at as I,b as je,bt as Me,ct as Ne,d as L,dt as Pe,et as Fe,f as Ie,g as Le,h as Re,it as ze,j as R,jt as Be,kt as z,l as Ve,m as B,n as He,nt as Ue,ot as We,p as Ge,q as Ke,r as qe,rt as Je,s as Ye,t as Xe,tt as Ze,vt as Qe,w as V,wt as $e,x as et,y as tt,yt as nt,zt as H}from"./tier-Dfakhk_U.js";var U=n(t(),1),W={type:`change`},rt={type:`start`},it={type:`end`},G=new $e,K=new Qe,q=Math.cos(70*We.DEG2RAD),J=new H,Y=2*Math.PI,X={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},at=1e-6,ot=class extends ye{constructor(e,t=null){super(e,t),this.state=X.NONE,this.target=new H,this.cursor=new H,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:`ArrowLeft`,UP:`ArrowUp`,RIGHT:`ArrowRight`,BOTTOM:`ArrowDown`},this.mouseButtons={LEFT:I.ROTATE,MIDDLE:I.DOLLY,RIGHT:I.PAN},this.touches={ONE:P.ROTATE,TWO:P.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle=`auto`,this._domElementKeyEvents=null,this._lastPosition=new H,this._lastQuaternion=new Me,this._lastTargetPosition=new H,this._quat=new Me().setFromUnitVectors(e.up,new H(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new be,this._sphericalDelta=new be,this._scale=1,this._panOffset=new H,this._rotateStart=new F,this._rotateEnd=new F,this._rotateDelta=new F,this._panStart=new F,this._panEnd=new F,this._panDelta=new F,this._dollyStart=new F,this._dollyEnd=new F,this._dollyDelta=new F,this._dollyDirection=new H,this._mouse=new F,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=ct.bind(this),this._onPointerDown=st.bind(this),this._onPointerUp=lt.bind(this),this._onContextMenu=Z.bind(this),this._onMouseWheel=ft.bind(this),this._onKeyDown=pt.bind(this),this._onTouchStart=mt.bind(this),this._onTouchMove=ht.bind(this),this._onMouseDown=ut.bind(this),this._onMouseMove=dt.bind(this),this._interceptControlDown=gt.bind(this),this._interceptControlUp=_t.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e===`grab`?this.domElement.style.cursor=`grab`:this.domElement.style.cursor=`auto`}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener(`pointerdown`,this._onPointerDown),this.domElement.addEventListener(`pointercancel`,this._onPointerUp),this.domElement.addEventListener(`contextmenu`,this._onContextMenu),this.domElement.addEventListener(`wheel`,this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener(`keydown`,this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction=`none`}disconnect(){this.state=X.NONE,this.domElement.removeEventListener(`pointerdown`,this._onPointerDown),this.domElement.ownerDocument.removeEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.removeEventListener(`pointerup`,this._onPointerUp),this.domElement.removeEventListener(`pointercancel`,this._onPointerUp),this.domElement.removeEventListener(`wheel`,this._onMouseWheel),this.domElement.removeEventListener(`contextmenu`,this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener(`keydown`,this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener(`keyup`,this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction=``,this.domElement.style.cursor=`auto`}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener(`keydown`,this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener(`keydown`,this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(W),this.update(),this.state=X.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;J.copy(t).sub(this.target),J.applyQuaternion(this._quat),this._spherical.setFromVector3(J),this.autoRotate&&this.state===X.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(n)&&isFinite(r)&&(n<-Math.PI?n+=Y:n>Math.PI&&(n-=Y),r<-Math.PI?r+=Y:r>Math.PI&&(r-=Y),n<=r?this._spherical.theta=Math.max(n,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+r)/2?Math.max(n,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let i=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let e=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),i=e!=this._spherical.radius}if(J.setFromSpherical(this._spherical),J.applyQuaternion(this._quatInverse),t.copy(this.target).add(J),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let e=null;if(this.object.isPerspectiveCamera){let t=J.length();e=this._clampDistance(t*this._scale);let n=t-e;this.object.position.addScaledVector(this._dollyDirection,n),this.object.updateMatrixWorld(),i=!!n}else if(this.object.isOrthographicCamera){let t=new H(this._mouse.x,this._mouse.y,0);t.unproject(this.object);let n=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),i=n!==this.object.zoom;let r=new H(this._mouse.x,this._mouse.y,0);r.unproject(this.object),this.object.position.sub(r).add(t),this.object.updateMatrixWorld(),e=J.length()}else console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled.`),this.zoomToCursor=!1;e!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(e).add(this.object.position):(G.origin.copy(this.object.position),G.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(G.direction))<q?this.object.lookAt(this.target):(K.setFromNormalAndCoplanarPoint(this.object.up,this.target),G.intersectPlane(K,this.target))))}else if(this.object.isOrthographicCamera){let e=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),e!==this.object.zoom&&(this.object.updateProjectionMatrix(),i=!0)}return this._scale=1,this._performCursorZoom=!1,i||this._lastPosition.distanceToSquared(this.object.position)>at||8*(1-this._lastQuaternion.dot(this.object.quaternion))>at||this._lastTargetPosition.distanceToSquared(this.target)>at?(this.dispatchEvent(W),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e===null?Y/60/60*this.autoRotateSpeed:Y/60*this.autoRotateSpeed*e}_getZoomScale(e){let t=Math.abs(e*.01);return .95**(this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){J.setFromMatrixColumn(t,0),J.multiplyScalar(-e),this._panOffset.add(J)}_panUp(e,t){this.screenSpacePanning===!0?J.setFromMatrixColumn(t,1):(J.setFromMatrixColumn(t,0),J.crossVectors(this.object.up,J)),J.multiplyScalar(e),this._panOffset.add(J)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;J.copy(r).sub(this.target);let i=J.length();i*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*i/n.clientHeight,this.object.matrix),this._panUp(2*t*i/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - pan disabled.`),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled.`),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled.`),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),r=e-n.left,i=t-n.top,a=n.width,o=n.height;this._mouse.x=r/a*2-1,this._mouse.y=-(i/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Y*this._rotateDelta.x/t.clientHeight),this._rotateUp(Y*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Y*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Y*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Y*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Y*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(n,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(n,r)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,i=Math.sqrt(n*n+r*r);this._dollyStart.set(0,i)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateEnd.set(n,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Y*this._rotateDelta.x/t.clientHeight),this._rotateUp(Y*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(n,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,i=Math.sqrt(n*n+r*r);this._dollyEnd.set(0,i),this._dollyDelta.set(0,(this._dollyEnd.y/this._dollyStart.y)**+this.zoomSpeed),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new F,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function st(e){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(e.pointerId),this.domElement.ownerDocument.addEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.addEventListener(`pointerup`,this._onPointerUp)),!this._isTrackingPointer(e)&&(this._addPointer(e),e.pointerType===`touch`?this._onTouchStart(e):this._onMouseDown(e),this._cursorStyle===`grab`&&(this.domElement.style.cursor=`grabbing`)))}function ct(e){this.enabled!==!1&&(e.pointerType===`touch`?this._onTouchMove(e):this._onMouseMove(e))}function lt(e){switch(this._removePointer(e),this._pointers.length){case 0:this.domElement.releasePointerCapture(e.pointerId),this.domElement.ownerDocument.removeEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.removeEventListener(`pointerup`,this._onPointerUp),this.dispatchEvent(it),this.state=X.NONE,this._cursorStyle===`grab`&&(this.domElement.style.cursor=`grab`);break;case 1:let t=this._pointers[0],n=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:n.x,pageY:n.y});break}}function ut(e){let t;switch(e.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case I.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(e),this.state=X.DOLLY;break;case I.ROTATE:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=X.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=X.ROTATE}break;case I.PAN:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=X.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=X.PAN}break;default:this.state=X.NONE}this.state!==X.NONE&&this.dispatchEvent(rt)}function dt(e){switch(this.state){case X.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(e);break;case X.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(e);break;case X.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(e);break}}function ft(e){this.enabled===!1||this.enableZoom===!1||this.state!==X.NONE||(e.preventDefault(),this.dispatchEvent(rt),this._handleMouseWheel(this._customWheelEvent(e)),this.dispatchEvent(it))}function pt(e){this.enabled!==!1&&this._handleKeyDown(e)}function mt(e){switch(this._trackPointer(e),this._pointers.length){case 1:switch(this.touches.ONE){case P.ROTATE:if(this.enableRotate===!1){this.state=X.NONE;break}this._handleTouchStartRotate(e),this.state=X.TOUCH_ROTATE;break;case P.PAN:if(this.enablePan===!1){this.state=X.NONE;break}this._handleTouchStartPan(e),this.state=X.TOUCH_PAN;break;default:this.state=X.NONE}break;case 2:switch(this.touches.TWO){case P.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(e),this.state=X.TOUCH_DOLLY_PAN;break;case P.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(e),this.state=X.TOUCH_DOLLY_ROTATE;break;default:this.state=X.NONE}break;default:this.state=X.NONE}this.state!==X.NONE&&this.dispatchEvent(rt)}function ht(e){switch(this._trackPointer(e),this.state){case X.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(e),this.update();break;case X.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(e),this.update();break;case X.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(e),this.update();break;case X.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(e),this.update();break;default:this.state=X.NONE}}function Z(e){this.enabled!==!1&&e.preventDefault()}function gt(e){e.key===`Control`&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener(`keyup`,this._interceptControlUp,{passive:!0,capture:!0}))}function _t(e){e.key===`Control`&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener(`keyup`,this._interceptControlUp,{passive:!0,capture:!0}))}var vt=2048,yt=4096;function bt(e,t=3){let n=0,r=0,i=0;return{size:e,add(a,o){let s=Math.ceil(a)+t*2,c=Math.ceil(o)+t*2;if(s>e||c>e||(i+s>e&&(n+=r,r=0,i=0),n+c>e))return null;let l={x:i+t,y:n+t,w:Math.ceil(a),h:Math.ceil(o)};return i+=s,r=Math.max(r,c),l}}}function xt(e,t,n=3){let r=[...e].sort((e,t)=>t.h-e.h||t.w-e.w||(e.id<t.id?-1:1)),i=bt(t,n),a=new Map;for(let e of r){let t=i.add(e.w,e.h);if(!t)return null;a.set(e.id,t)}return a}function St(e,t=512,n=vt,r=3,i=n,a=1){let o=t=>e.map(e=>({id:e.id,w:Math.max(4,Math.floor(e.w*t)),h:Math.max(4,Math.floor(e.h*t))})),s=Math.min(i,n);for(let n=t;n<=s;n*=2){let t=xt(e,n,r);if(t)return{size:n,scale:1,cells:t}}let c=1;if(s<n){for(;c*.9>=a-1e-9;){c*=.9;let e=xt(o(c),s,r);if(e)return{size:s,scale:c,cells:e}}for(let e=s*2;e<=n;e*=2){let t=xt(o(c),e,r);if(t)return{size:e,scale:c,cells:t}}}for(let e=0;e<20;e++){c*=.8;let e=xt(o(c),n,r);if(e)return{size:n,scale:c,cells:e}}return{size:n,scale:c,cells:new Map}}function Ct(e,t){let n=e.x+.5,r=e.y+.5,i=Math.max(0,e.w-1),a=Math.max(0,e.h-1);return[n/t,1-(r+a)/t,i/t,a/t]}function wt(e){let t=e.min??512,n=e.pad??3,r=Math.min(e.soft??e.max,e.max),i=e.minScale??1,a=e.fullShare??.25,o=e.maxInflight??8,s=e.maxPartial??4,c=e.fullIntervalMs??120,l=e.now??(()=>typeof performance<`u`?performance.now():Date.now()),u=-1/0,d=[],f=t,p=1,m=bt(f,n),h=!1,g=new Map,_=new Map,v=new Map,y=new Map,b=new Map,x=new Set,S=[],ee=new Map,te=!1,ne=!1,C=!1,w=e=>Math.max(4,Math.floor(e.px*p)),T=e=>Math.max(4,Math.floor(e.pxH*p));function re(t,n,r){e.surface.draw(n,r),g.set(t,r),v.set(t,n),d.push({id:t,cell:r,bitmap:n})}function E(){_.clear();for(let[e,t]of g)_.set(e,Ct(t,f));d=[]}function ie(i){let a=0;for(let e of i)a+=(e.px+n*2)*(e.pxH+n*2);let o=t;for(;o<r&&o*o<a*1.2;)o*=2;f=o,m=bt(f,n),e.surface.resize(f),ne=!0,C=!0}function ae(){let a=[],o=new Map;for(let[e,t]of ee){let n=v.get(e)??b.get(e);n&&(a.push({id:e,px:t.px,pxH:t.pxH}),o.set(e,n))}let s=St(a.map(e=>({id:e.id,w:e.px,h:e.pxH})),t,e.max,n,r,i);s.size===f?e.surface.clear():(f=s.size,e.surface.resize(f),ne=!0),p=s.scale,g.clear(),v.clear(),b.clear(),d=[],m=bt(f,n);let c=[...s.cells.entries()].sort((e,t)=>e[1].y-t[1].y||e[1].x-t[1].x);for(let[e]of c){let t=ee.get(e),n=m.add(w(t),T(t));n&&re(e,o.get(e),n)}C=!0}function D(){for(;!te&&x.size<o&&S.length>0;){let t=S.shift(),n=t.id;g.has(n)||x.has(n)||y.has(n)||b.has(n)||(x.add(n),e.source.ensure(t).then(t=>{x.delete(n),!te&&(y.set(n,t.bitmap),D(),e.onArrive?.())},()=>{x.delete(n),!te&&(D(),e.onArrive?.())}))}}return{get size(){return f},get scale(){return p},get cellCount(){return g.size},want(e){ee=e,!h&&e.size>0&&(h=!0,ie(e.values())),S=[];for(let[t,n]of e)g.has(t)||x.has(t)||y.has(t)||b.has(t)||S.push(n);S.sort((e,t)=>e.px*e.pxH-t.px*t.pxH),D()},flush(){let e={changed:!1,full:!1,resized:!1,partial:[],retryMs:0};for(let[e,t]of y){y.delete(e);let n=ee.get(e);if(!n||g.has(e))continue;let r=b.size===0?m.add(w(n),T(n)):null;if(!r){b.set(e,t);continue}re(e,t,r)}let t=S.length>0;for(let e of x)ee.has(e)&&(t=!0);b.size>0&&!t&&ae();let n=l(),r=C,i=[];if(!r&&d.length>0){let o=0;for(let e of d)o+=e.cell.w*e.cell.h;let l=d.length<=s&&o<=a*f*f;_.size===0?l?i=d:r=!0:t?n-u>=c?r=!0:e.retryMs=Math.ceil(c-(n-u)):l?i=d:r=!0}if(r)e.full=!0,C=!1,u=n,E(),e.changed=!0;else if(i.length>0){for(let e of i)_.set(e.id,Ct(e.cell,f));e.partial=i,d=[],e.changed=!0}return e.resized=ne,ne=!1,e.resized&&(e.changed=!0),e},uv:e=>_.get(e)??null,has:e=>g.has(e),pending:()=>x.size+y.size+S.length,dispose(){te=!0,S=[],g.clear(),_.clear(),v.clear(),y.clear(),b.clear(),d=[]}}}function Tt(e){let t=e.svg??(()=>a(i(e.look,e.state,e.view)));return{key:e.id,svg:t,widthPx:e.px,aspect:e.aspect}}function Et(e){let t=e.renderer,n=e.cache??g,r=document.createElement(`canvas`);r.width=r.height=1;let i=r.getContext(`2d`);if(!i)throw Error(`3D view: 2D canvas unavailable for the plant atlas`);let a=document.createElement(`canvas`),o=a.getContext(`2d`),s=p(),c=0,l=!1,u=0,d=new Ce;d.premultiplyAlpha=!0;let f=new F;function p(){let t=new xe(r);return t.colorSpace=me,t.generateMipmaps=!0,t.minFilter=Je,t.magFilter=Ue,t.anisotropy=Math.max(1,e.anisotropy),t.premultiplyAlpha=!0,t}let m=wt({source:{ensure:e=>n.ensure(Tt(e))},surface:{resize(e){r.width=r.height=e},clear(){i.clearRect(0,0,r.width,r.height)},draw(e,t){i.clearRect(t.x-3,t.y-3,t.w+6,t.h+6),i.drawImage(e,t.x,t.y,t.w,t.h)}},onArrive:()=>{l||e.onArrive()},max:e.maxSize??2048,soft:e.softSize,minScale:e.minScale});function h(e,t,n){return e.width===t&&e.height===n&&typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement?e:(a.width!==t||a.height!==n?(a.width=t,a.height=n):o.clearRect(0,0,t,n),o.drawImage(e,0,0,t,n),a)}return{get texture(){return s},get size(){return m.size},get cellCount(){return m.cellCount},get uploadMs(){return c},ensure:e=>m.want(e),flush(){let n=m.flush();if(n.retryMs>0&&!u&&(u=window.setTimeout(()=>{u=0,l||e.onArrive()},n.retryMs)),!n.changed&&!n.full)return`none`;let r=!1;n.resized&&(s.dispose(),s=p(),r=!0);let i=performance.now();if(n.full)s.needsUpdate=!0,t.initTexture(s);else if(n.partial.length>0){let e=m.size,r=n.partial.length-1;n.partial.forEach((n,i)=>{s.mipmapsAutoUpdate=i===r,d.image=h(n.bitmap,n.cell.w,n.cell.h),f.set(n.cell.x,e-n.cell.y-n.cell.h),t.copyTextureToTexture(d,s,null,f)}),s.mipmapsAutoUpdate=!0}return c+=performance.now()-i,r?`texture`:n.changed?`uv`:`none`},uv:e=>m.uv(e),has:e=>m.has(e),pending:()=>m.pending(),restore(){s.needsUpdate=!0},dispose(){l=!0,window.clearTimeout(u),m.dispose(),s.dispose(),r.width=r.height=1,a.width=a.height=1}}}function Dt(){return{uSunDir:{value:new H(.4,.8,.3).normalize()},uSunColor:{value:new M(1,.96,.88)},uSkyColor:{value:new M(.42,.5,.6)},uGroundColor:{value:new M(.22,.24,.16)},uLightmap:{value:null},uLightmapRect:{value:new fe(0,0,1,1)},uLightmapOn:{value:0},uFogColor:{value:new M(.78,.84,.88)},uFogNear:{value:60},uFogFar:{value:260},uTime:{value:0},uWind:{value:0}}}var Ot=`
uniform vec3 uSunDir;
uniform vec3 uSunColor;
uniform vec3 uSkyColor;
uniform vec3 uGroundColor;
uniform sampler2D uLightmap;
uniform vec4 uLightmapRect;
uniform float uLightmapOn;
uniform vec3 uFogColor;
uniform float uFogNear;
uniform float uFogFar;
uniform float uTime;
uniform float uWind;

vec4 lightmapAt(vec3 p) {
  if (uLightmapOn < 0.5) return vec4(1.0);
  vec2 uv = vec2((p.x - uLightmapRect.x) * uLightmapRect.z, (p.z - uLightmapRect.y) * uLightmapRect.w);
  if (uv.x < 0.0 || uv.y < 0.0 || uv.x > 1.0 || uv.y > 1.0) return vec4(1.0);
  return texture2D(uLightmap, uv);
}
float sunVisibility(vec3 p) {
  vec4 t = lightmapAt(p);
  float top = t.b * ${16 .toFixed(1)};
  // above the shadow volume: lit; a 0.4 m soft band at its top
  return mix(t.r, 1.0, smoothstep(top - 0.4, top + 0.05, p.y));
}
float groundAO(vec3 p) { return lightmapAt(p).g; }
vec3 worldLight(vec3 albedo, vec3 n, vec3 p, float ao) {
  float ndl = max(dot(n, uSunDir), 0.0);
  vec3 hemi = mix(uGroundColor, uSkyColor, n.y * 0.5 + 0.5);
  return albedo * (uSunColor * ndl * sunVisibility(p) + hemi * ao);
}
vec3 applyFog(vec3 col, float d) {
  return mix(col, uFogColor, smoothstep(uFogNear, uFogFar, d));
}
`;function kt(e,t){e.onBeforeCompile=e=>{Object.assign(e.uniforms,t),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vWorldPosWL;`).replace(`#include <worldpos_vertex>`,`#include <worldpos_vertex>
vWorldPosWL = (modelMatrix * vec4(transformed, 1.0)).xyz;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vWorldPosWL;
`+Ot).replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>
  reflectedLight.directDiffuse *= sunVisibility(vWorldPosWL);
  reflectedLight.directSpecular *= sunVisibility(vWorldPosWL);
  reflectedLight.indirectDiffuse *= groundAO(vWorldPosWL);`)},e.customProgramCacheKey=()=>`worldLight1`,e.needsUpdate=!0}var At=`
vec3 gradeColor(vec3 c) {
  float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
  // split toning: shade a touch cool, sunlight a touch warm
  c *= mix(vec3(0.955, 0.99, 1.05), vec3(1.03, 1.0, 0.955), smoothstep(0.03, 0.5, l));
  // a little extra saturation, mostly on foliage greens
  float l2 = dot(c, vec3(0.2126, 0.7152, 0.0722));
  float green = clamp((c.g - 0.5 * (c.r + c.b)) * 5.0, 0.0, 1.0);
  c = mix(vec3(l2), c, 1.02 + 0.04 * green);
  // lifted toe: the darkest shade keeps a little air
  c += vec3(0.005, 0.006, 0.008) * (1.0 - smoothstep(0.0, 0.07, l2));
  // filmic shoulder: identity below 0.72, highlights roll off softly toward 1 (sun glint, bright sky)
  vec3 hi = max(c - 0.72, 0.0);
  c = min(c, 0.72) + 0.28 * (1.0 - exp(-hi / 0.28));
  return max(c, vec3(0.0));
}
`;function jt(e){let t=e.onBeforeCompile;e.onBeforeCompile=(n,r)=>{t.call(e,n,r),n.fragmentShader.includes(`gradeColor(`)||(n.fragmentShader=n.fragmentShader.replace(`#include <common>`,`#include <common>
`+At).replace(`#include <tonemapping_fragment>`,`gl_FragColor.rgb = gradeColor(gl_FragColor.rgb);
#include <tonemapping_fragment>`))};let n=e.customProgramCacheKey.bind(e);e.customProgramCacheKey=()=>n()+`|grade1`,e.needsUpdate=!0}function Mt(){return{map:{value:null},uAtlasSize:{value:512},uAlphaTest:{value:.45},uDither:{value:.3},uCapFade:{value:[1,1]},uMipAlpha:{value:.28},uExposure:{value:1},uLodDist:{value:55},uGrassFade:{value:[16,34]},uGrassElev:{value:1},uGrassColor:{value:new M(`#6b8f47`)},uLight:{value:1},uTint:{value:new M(1,1,1)},uSun:{value:[-.45,.8,-.3]},uShadowDark:{value:.58}}}function Nt(e,t){e instanceof z&&Object.assign(e.uniforms,t)}var Q=`
${Ot}
${At}
// interleaved gradient noise (Jimenez): a cheap, stable blue-noise-like pattern
float ign( vec2 p ) { return fract( 52.9829189 * fract( dot( p, vec2( 0.06711056, 0.00583715 ) ) ) ); }
vec3 rawRgb( float f ) {
  float r = floor( f / 65536.0 );
  float g = floor( ( f - r * 65536.0 ) / 256.0 );
  return vec3( r, g, f - r * 65536.0 - g * 256.0 ) / 255.0;
}
vec3 unpackRgb( float f ) {
  vec3 c = rawRgb( f );
  return c * c * ( c * 0.305306011 + 0.682171111 ) + 0.012522878; // sRGB → linear (fit)
}
// the same wind for wood and leaves: they stay attached
vec3 windSway( vec3 p, float w, float ph ) {
  float t = uTime;
  return vec3( sin( t * 1.37 + ph + p.x * 0.31 ) + 0.35 * sin( t * 2.9 + ph * 1.7 ), 0.0, sin( t * 1.13 + ph * 1.3 + p.z * 0.29 ) ) * ( w * uWind * 0.07 );
}
`,Pt=`
// light of a foliage pixel: wrapped sun · visibility + hemisphere · AO + translucency + rim
vec3 foliageLight( vec3 n, vec3 toCam, vec3 p, float ao, float wrap, float thin ) {
  float vis = sunVisibility( p );
  #ifdef PLANT_LIT
    vis *= getShadowMask();
  #endif
  float ndl = dot( n, uSunDir );
  float diff = max( 0.0, ( ndl + wrap ) / ( 1.0 + wrap ) );
  vec3 hemi = mix( uGroundColor, uSkyColor, n.y * 0.5 + 0.5 );
  // backlit: looking toward the sun through the leaves
  float back = pow( max( 0.0, dot( - toCam, uSunDir ) ), 3.0 );
  float rimF = 1.0 - abs( dot( n, toCam ) );
  vec3 trans = uSunColor * vec3( 1.0, 1.06, 0.62 ) * ( back * ( 0.3 + 0.7 * rimF ) * thin * vis * 0.75 );
  vec3 rim = uSkyColor * ( pow( rimF, 3.0 ) * 0.22 * ao );
  // leaves scatter: a little more sky than a solid would get
  return uSunColor * ( diff * vis ) + hemi * ( ao * 1.12 ) + trans + rim;
}
vec4 finish( vec3 col, vec3 p ) {
  col = applyFog( col, length( cameraPosition - p ) );
  return vec4( gradeColor( col ), 1.0 );
}
`,Ft=`
uniform sampler2D map;
uniform float uAtlasSize;
uniform float uAlphaTest;
uniform float uMipAlpha;
uniform float uDither;
float cardAlpha( float a, vec2 uv ) {
  vec2 t = uv * uAtlasSize;
  vec2 dx = dFdx( t );
  vec2 dy = dFdy( t );
  float lod = max( 0.0, 0.5 * log2( max( dot( dx, dx ), dot( dy, dy ) ) ) );
  return a * ( 1.0 + lod * uMipAlpha );
}
// screen-door threshold: a soft, stable edge instead of a hard cut
float alphaCut() { return uAlphaTest + ( ign( gl_FragCoord.xy ) - 0.5 ) * uDither; }
`,It=`
#ifdef PLANT_LIT
  #include <shadowmap_pars_vertex>
#endif
`,Lt=`
#ifdef PLANT_LIT
  #include <bsdfs>
  #include <lights_pars_begin>
  #include <shadowmap_pars_fragment>
  #include <shadowmask_pars_fragment>
#endif
`,Rt=`
attribute vec4 iA;
attribute vec4 iB;
attribute vec4 iC;
attribute vec4 iUv;
uniform vec2 uCapFade;
varying vec2 vUv;
varying vec3 vWorld;
varying vec2 vLocal;
varying vec3 vAcross;
varying vec3 vFace;
varying float vGrad;
varying float vJit;
varying float vFlat;

bool cardWorld( out vec3 world ) {
  float u = position.x;
  float v = position.y;
  float k = position.z;
  float mode = iB.w;
  world = vec3( 0.0 );
  vGrad = 0.0;
  vJit = iC.x;
  vFlat = 0.0;
  if ( iUv.z <= 0.0 ) return false;
  if ( mode < 0.5 ) {
    float ang = iA.w + k * iB.z;
    vec2 d = vec2( cos( ang ), - sin( ang ) );
    // a little width variance per plane: the crossing is less obvious
    float w = iB.x * ( 1.0 + 0.08 * sin( iC.y * 6.2832 + k * 2.4 ) );
    world = iA.xyz + vec3( d.x * u * w, v * iB.y, d.y * u * w );
    // wind: the top sways, the base stays
    world += windSway( iA.xyz, v * v * min( 1.0, iB.y ) * 0.6, iC.y * 6.2832 );
    vAcross = vec3( d.x, 0.0, d.y );
    vFace = vec3( - d.y, 0.0, d.x );
    vLocal = vec2( u * 2.0, v * 2.0 - 1.0 );
    vGrad = iC.z * ( 1.0 - smoothstep( 0.0, 0.55, v ) );
    // alternate planes (and half the plants) show the sprite mirrored
    float m = mod( k + iC.w, 2.0 );
    float uu = m > 0.5 ? 0.5 - u : u + 0.5;
    vUv = iUv.xy + vec2( uu, v ) * iUv.zw;
  } else {
    #ifdef CARD_DEPTH
      return false; // caps and flats cast nothing
    #endif
    float fade = mode < 1.5 ? 1.0 : ( mode < 2.5 ? uCapFade.x : uCapFade.y );
    if ( fade < 0.01 ) return false;
    float c = cos( iA.w );
    float sn = sin( iA.w );
    vec2 p = vec2( u * iB.x, - ( v - 0.5 ) * iB.y ) * fade;
    world = iA.xyz + vec3( p.x * c + p.y * sn, 0.0, - p.x * sn + p.y * c );
    vAcross = vec3( 1.0, 0.0, 0.0 );
    vFace = vec3( 0.0, 1.0, 0.0 );
    vLocal = vec2( u * 2.0, ( v - 0.5 ) * 2.0 );
    vFlat = 1.0;
    vUv = iUv.xy + vec2( u + 0.5, v ) * iUv.zw;
  }
  vWorld = world;
  return true;
}
`;function zt(e,t){let n=t.world??Dt();return t.lit?{..._e.merge([V.lights]),...n,...e}:{...n,...e}}function Bt(e){return e.a2c?{blending:5,blendEquation:100,blendSrc:201,blendDst:200,blendEquationAlpha:100,blendSrcAlpha:200,blendDstAlpha:201}:{}}var Vt=e=>({...e.lit?{PLANT_LIT:``}:{},...e.a2c?{PLANT_A2C:``}:{}}),Ht=`
  #ifdef PLANT_A2C
    float outA = clamp( ( a - uAlphaTest ) / max( fwidth( a ), 1e-4 ) + 0.5, 0.0, 1.0 );
    if ( outA <= 0.0 ) discard;
  #else
    if ( a < alphaCut() ) discard;
    float outA = 1.0;
  #endif
`;function Ut(e,t={}){return new z({uniforms:zt(e,t),defines:Vt(t),vertexShader:`
      #include <common>
      ${It}
      ${Q}
      ${Rt}
      void main() {
        vec3 world;
        if ( ! cardWorld( world ) ) {
          gl_Position = vec4( 0.0, 0.0, 2.0, 1.0 ); // outside the clip volume
          return;
        }
        vec4 worldPosition = modelMatrix * vec4( world, 1.0 );
        vec4 mvPosition = viewMatrix * worldPosition;
        gl_Position = projectionMatrix * mvPosition;
        #ifdef PLANT_LIT
          #include <shadowmap_vertex>
        #endif
      }
    `,fragmentShader:`
      uniform float uExposure;
      varying vec3 vWorld;
      varying vec2 vLocal;
      varying vec3 vAcross;
      varying vec3 vFace;
      varying float vGrad;
      varying float vJit;
      varying float vFlat;
      varying vec2 vUv;
      #include <common>
      ${Lt}
      ${Q}
      ${Pt}
      ${Ft}
      void main() {
        vec4 c = texture2D( map, vUv );
        float a = cardAlpha( c.a, vUv );
        ${Ht}
        vec3 alb = c.rgb / max( c.a, 1e-3 );
        vec3 toCam = normalize( cameraPosition - vWorld );
        vec3 n;
        if ( vFlat > 0.5 ) {
          n = normalize( vec3( vLocal.x * 0.25, 1.0, vLocal.y * 0.25 ) );
        } else {
          // the card is a slice through the plant's ellipsoid: a ball normal per pixel
          vec3 f = vFace * ( dot( vFace, toCam ) < 0.0 ? -1.0 : 1.0 );
          float lu = vLocal.x;
          float lv = vLocal.y;
          float k = sqrt( max( 0.0, 1.0 - lu * lu - lv * lv * 0.5 ) );
          n = normalize( vAcross * ( lu * 0.9 ) + vec3( 0.0, lv * 0.55 + 0.3, 0.0 ) + f * ( k + 0.15 ) );
        }
        float ao = ( 1.0 - vGrad ) * mix( groundAO( vWorld ), 1.0, smoothstep( 0.25, 1.4, vWorld.y ) );
        // flowers keep their colour in the shade: saturated, non-green texels get a lift
        float mx = max( alb.r, max( alb.g, alb.b ) );
        float sat = ( mx - min( alb.r, min( alb.g, alb.b ) ) ) / max( mx, 1e-3 );
        float bloom = smoothstep( 0.35, 0.7, sat ) * smoothstep( 0.12, 0.4, mx ) * step( alb.g, max( alb.r, alb.b ) * 1.05 );
        vec3 L = foliageLight( n, toCam, vWorld, ao, 0.55 + 0.3 * bloom, 1.0 - vFlat );
        vec3 col = alb * ( L + bloom * 0.22 * ( uSkyColor + uSunColor * 0.4 ) ) * ( vJit * uExposure );
        gl_FragColor = finish( col, vWorld );
        gl_FragColor.a = outA;
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,side:2,fog:!1,lights:!!t.lit,transparent:!1,depthWrite:!0,alphaToCoverage:!!t.a2c,...Bt(t)})}function Wt(e,t){return new z({uniforms:{...t??Dt(),...e},defines:{CARD_DEPTH:``},vertexShader:`
      #include <common>
      ${Q}
      ${Rt}
      void main() {
        vec3 world;
        if ( ! cardWorld( world ) ) {
          gl_Position = vec4( 0.0, 0.0, 2.0, 1.0 );
          return;
        }
        gl_Position = projectionMatrix * viewMatrix * modelMatrix * vec4( world, 1.0 );
      }
    `,fragmentShader:`
      #include <common>
      ${Q}
      ${Ft}
      varying vec2 vUv;
      void main() {
        if ( cardAlpha( texture2D( map, vUv ).a, vUv ) < 0.5 ) discard;
        gl_FragColor = vec4( 1.0 );
      }
    `,side:2})}function Gt(e){let t=[],n=[];for(let r=0;r<e;r++){let e=r*4;t.push(-.5,0,r,.5,0,r,.5,1,r,-.5,1,r),n.push(e,e+1,e+2,e,e+2,e+3)}let r=new ue;return r.setAttribute(`position`,new j(t,3)),r.setIndex(n),r.instanceCount=0,r}var Kt=`
attribute vec4 iA;
attribute vec4 iB;
attribute vec4 iC;
attribute vec4 iD;
attribute vec4 iUv;
uniform float uLodDist;
uniform vec2 uGrassFade;
uniform float uGrassElev;
uniform vec3 uGrassColor;
varying vec2 vUv;
varying vec2 vCorner;
varying vec3 vBall;
varying vec3 vWorld;
varying vec3 vNc;
varying float vCore;
varying float vLow;
varying vec3 vLeaf;
varying vec3 vFlower;
varying vec3 vWood;
varying float vFade;
varying float vMode;

bool clumpWorld( out vec3 world ) {
  vec2 q = position.xy;
  vec3 c = iA.xyz;
  float s = iA.w;
  float mode = iB.w;
  float aspect = floor( iD.w ) / 100.0;
  float rank = fract( iD.w );
  world = vec3( 0.0 );
  if ( iUv.z <= 0.0 ) return false;
  float dist = length( cameraPosition - c );
  float fade;
  if ( mode < 1.5 ) {
    // LOD: far crowns keep an even subset of their clumps; the survivors grow
    float keepRaw = max( 0.42, 1.35 - dist / uLodDist );
    float keep = min( 1.0, keepRaw );
    if ( rank > keepRaw ) return false;
    s *= inversesqrt( keep );
    fade = clamp( ( keepRaw - rank ) * 14.0, 0.0, 1.0 );
  } else {
    // grass: dissolves with distance and from high above
    fade = ( 1.0 - smoothstep( uGrassFade.x, uGrassFade.y, dist ) ) * uGrassElev;
    if ( rank > fade * 1.15 ) return false;
    fade = clamp( ( fade * 1.15 - rank ) * 6.0, 0.0, 1.0 );
  }
  vec3 sway = windSway( c, iC.z, iC.w );
  vec3 camR = vec3( viewMatrix[ 0 ][ 0 ], viewMatrix[ 1 ][ 0 ], viewMatrix[ 2 ][ 0 ] );
  vec3 camU = vec3( viewMatrix[ 0 ][ 1 ], viewMatrix[ 1 ][ 1 ], viewMatrix[ 2 ][ 1 ] );
  if ( mode < 0.5 ) {
    // a ball facing the camera, turned so it grows AWAY from the crown's
    // centre on screen (twig fans radiate outward from any side)
    vec3 d = c - iB.xyz;
    vec2 sd = vec2( dot( d, camR ), dot( d, camU ) ) / max( 0.05, iC.x );
    float h = fract( sin( dot( c.xz, vec2( 12.9898, 78.233 ) ) ) * 43758.5453 );
    vec2 up2 = normalize( sd + vec2( 0.0, 0.45 ) + vec2( h - 0.5, 0.0 ) * 0.6 );
    vec2 rt = vec2( up2.y, - up2.x );
    vec2 p2 = ( rt * q.x + up2 * ( q.y * aspect ) ) * s;
    world = c + camR * p2.x + camU * p2.y + sway;
    // the pixel's place on the ball, in world space (the quad is turned)
    vBall = camR * ( rt.x * q.x + up2.x * q.y ) + camU * ( rt.y * q.x + up2.y * q.y );
    // leaf flutter
    world += camR * ( sin( uTime * 5.3 + iC.w + q.y * 2.1 ) * 0.015 * s * uWind );
  } else {
    // turn about the vertical toward the camera
    vec3 toC = cameraPosition - c;
    vec3 hz = normalize( vec3( toC.x, 0.0, toC.z ) + vec3( 1e-4, 0.0, 0.0 ) );
    vec3 rgt = vec3( hz.z, 0.0, - hz.x );
    float hh = s * 2.0 * aspect;
    float t = q.y * 0.5 + 0.5;
    vBall = rgt * q.x + vec3( 0.0, q.y, 0.0 );
    if ( mode < 1.5 ) world = c + rgt * ( q.x * s ) + vec3( 0.0, ( t - 1.0 ) * hh, 0.0 ) + sway * ( 1.6 - t );
    else world = c + rgt * ( q.x * s ) + vec3( 0.0, t * hh, 0.0 ) + sway * t;
  }
  vec3 R = vec3( iC.x, iC.y, iC.x );
  vec3 e = ( c - iB.xyz ) / R;
  vNc = normalize( e / R + vec3( 0.0, 1e-4, 0.0 ) );
  vCore = length( e );
  vLow = e.y;
  vUv = iUv.xy + ( q * 0.5 + 0.5 ) * iUv.zw;
  vCorner = q;
  vWorld = world;
  // grass: the lawn's own colour × the tuft's jitter (bytes around 128 = × 1)
  vLeaf = mode > 1.5 ? uGrassColor * ( rawRgb( iD.x ) * 1.9922 ) : unpackRgb( iD.x );
  vFlower = unpackRgb( iD.y );
  vWood = unpackRgb( iD.z );
  vFade = fade;
  vMode = mode;
  return true;
}
`;function qt(e,t={}){return new z({uniforms:zt(e,t),defines:Vt(t),vertexShader:`
      #include <common>
      ${It}
      ${Q}
      ${Kt}
      void main() {
        vec3 world;
        if ( ! clumpWorld( world ) ) {
          gl_Position = vec4( 0.0, 0.0, 2.0, 1.0 );
          return;
        }
        vec4 worldPosition = modelMatrix * vec4( world, 1.0 );
        vec4 mvPosition = viewMatrix * worldPosition;
        gl_Position = projectionMatrix * mvPosition;
        #ifdef PLANT_LIT
          #include <shadowmap_vertex>
        #endif
      }
    `,fragmentShader:`
      uniform float uExposure;
      varying vec2 vUv;
      varying vec2 vCorner;
      varying vec3 vBall;
      varying vec3 vWorld;
      varying vec3 vNc;
      varying float vCore;
      varying float vLow;
      varying vec3 vLeaf;
      varying vec3 vFlower;
      varying vec3 vWood;
      varying float vFade;
      varying float vMode;
      #include <common>
      ${Lt}
      ${Q}
      ${Pt}
      ${Ft}
      void main() {
        // dissolve (LOD, distance) as a screen door
        if ( vFade < 0.999 && ign( gl_FragCoord.yx + 17.0 ) > vFade ) discard;
        vec4 t = texture2D( map, vUv );
        float a = cardAlpha( t.a, vUv );
        ${Ht}
        // palette swap: r = shade, g = flower mask, b = wood mask
        vec3 m = t.rgb / max( t.a, 1e-3 );
        vec3 alb = mix( mix( vLeaf, vWood, m.b ), vFlower, m.g ) * ( m.r * 2.0 );
        vec3 toCam = normalize( cameraPosition - vWorld );
        vec3 n;
        float ao;
        if ( vMode < 0.5 ) {
          // crown ellipsoid normal + the clump's own ball normal
          float k = sqrt( max( 0.0, 1.0 - dot( vBall, vBall ) ) );
          vec3 nb = normalize( vBall + toCam * ( k + 0.1 ) );
          n = normalize( vNc * 1.1 + nb * 0.85 );
          // dark core and underside of the crown, the inner side of each ball
          float deep = 1.0 - vMode * 2.4; // trees 1, shrubs 0.4
          ao = mix( 1.0, mix( 0.3, 1.0, smoothstep( 0.15, 0.95, vCore ) ) * mix( 0.45, 1.0, smoothstep( -0.9, 0.4, vLow ) ), deep ) * ( 0.75 + 0.25 * k );
        } else if ( vMode < 1.5 ) {
          n = normalize( vNc + toCam * 0.6 + vec3( 0.0, 0.2, 0.0 ) );
          ao = mix( 0.5, 1.0, smoothstep( 0.0, 1.0, vCorner.y * 0.5 + 0.5 ) );
        } else {
          n = normalize( vec3( 0.0, 1.0, 0.0 ) + toCam * 0.25 );
          ao = mix( 0.78, 1.0, vCorner.y * 0.5 + 0.5 );
        }
        ao *= mix( groundAO( vWorld ), 1.0, smoothstep( 0.3, 2.5, vWorld.y ) );
        float thin = ( 1.0 - m.b ) * ( 1.0 - 0.5 * m.g );
        vec3 L = foliageLight( n, toCam, vWorld, ao, mix( 0.32, 0.8, m.g ), thin );
        vec3 col = alb * L * uExposure;
        gl_FragColor = finish( col, vWorld );
        gl_FragColor.a = outA;
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,side:2,fog:!1,lights:!!t.lit,transparent:!1,depthWrite:!0,alphaToCoverage:!!t.a2c,...Bt(t)})}function Jt(e,t){return new z({uniforms:{...t??Dt(),...e},vertexShader:`
      #include <common>
      ${Q}
      ${Kt}
      void main() {
        vec3 world;
        if ( ! clumpWorld( world ) || vMode > 1.5 ) {
          gl_Position = vec4( 0.0, 0.0, 2.0, 1.0 ); // grass casts nothing
          return;
        }
        gl_Position = projectionMatrix * viewMatrix * modelMatrix * vec4( world, 1.0 );
      }
    `,fragmentShader:`
      #include <common>
      ${Q}
      ${Ft}
      varying vec2 vUv;
      void main() {
        if ( cardAlpha( texture2D( map, vUv ).a, vUv ) < 0.5 ) discard;
        gl_FragColor = vec4( 1.0 );
      }
    `,side:2})}function Yt(){let e=new ue;return e.setAttribute(`position`,new j([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),e.setIndex([0,1,2,0,2,3]),e.instanceCount=0,e}function Xt(e={}){let t=e.world??Dt();return new z({uniforms:{...e.lit?_e.merge([V.lights]):{},...t,uExposure:e.exposure??{value:1}},defines:e.lit?{PLANT_LIT:``}:{},vertexShader:`
      #include <common>
      ${It}
      ${Q}
      attribute vec3 color;
      attribute vec2 aWind;
      varying vec3 vCol;
      varying vec3 vN;
      varying vec3 vWorld;
      void main() {
        vec3 p = position + windSway( position, aWind.x, aWind.y );
        vec4 worldPosition = modelMatrix * vec4( p, 1.0 );
        vec4 mvPosition = viewMatrix * worldPosition;
        gl_Position = projectionMatrix * mvPosition;
        vCol = color;
        vN = normal;
        vWorld = worldPosition.xyz;
        #ifdef PLANT_LIT
          vec3 transformedNormal = normalMatrix * normal;
          #include <shadowmap_vertex>
        #endif
      }
    `,fragmentShader:`
      uniform float uExposure;
      varying vec3 vCol;
      varying vec3 vN;
      varying vec3 vWorld;
      #include <common>
      ${Lt}
      ${Q}
      ${Pt}
      void main() {
        vec3 n = normalize( vN );
        float vis = sunVisibility( vWorld );
        #ifdef PLANT_LIT
          vis *= getShadowMask();
        #endif
        float ndl = dot( n, uSunDir );
        float diff = max( 0.0, ( ndl + 0.25 ) / 1.25 );
        vec3 hemi = mix( uGroundColor, uSkyColor, n.y * 0.5 + 0.5 );
        float ao = mix( groundAO( vWorld ), 1.0, smoothstep( 0.2, 1.5, vWorld.y ) );
        // bark grain: fine vertical streaks, no texture
        float grain = 0.9 + 0.1 * sin( dot( vWorld.xz, vec2( 61.0, 47.0 ) ) + vWorld.y * 3.0 );
        vec3 col = vCol * grain * ( uSunColor * diff * vis + hemi * ao ) * uExposure;
        gl_FragColor = finish( col, vWorld );
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,side:0,fog:!1,lights:!!e.lit})}var Zt=new Set([`pergola`,`arch`,`parasol`]);function Qt(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function $t(e){let t=[];for(let n of e.beds??[]){if(y(n))continue;let e=n.shape,r=C(e);t.push({box:{x0:r.xM,z0:r.yM,x1:r.xM+r.wM,z1:r.yM+r.hM},inside:(t,n)=>o({xM:t,yM:n},e)})}for(let n of e.structures??[]){if(Zt.has(n.kind))continue;let e=S(n);if(e.length<3)continue;let r=1/0,i=1/0,a=-1/0,o=-1/0;for(let t of e)r=Math.min(r,t.xM),a=Math.max(a,t.xM),i=Math.min(i,t.yM),o=Math.max(o,t.yM);t.push({box:{x0:r,z0:i,x1:a,z1:o},inside:(t,n)=>O({xM:t,yM:n},e)})}return t}var en=(e,t,n,r)=>t>=e.x0-r&&t<=e.x1+r&&n>=e.z0-r&&n<=e.z1+r;function tn(e,t,n){if(!t)return 0;let r=n.max??(n.nicer?8e3:4e3),i=1.5,a=n.bounds.minX-i,o=n.bounds.maxX+i,s=n.bounds.minZ-i,c=n.bounds.maxZ+i,l=Math.max(1,(o-a)*(c-s)),u=$t(t),d=Math.max(.16,Math.sqrt(l/r)),f=e.sheets.indexOf(je);f<0&&(f=e.sheets.length,e.sheets.push(je)),n.sprites?.set(je,et(!!n.nicer));let p=Qt(2654435769),m={cx:0,cy:-1e3,cz:0,rx:1,ry:1},h=0;for(let t=s+d/2;t<c&&h<r;t+=d)for(let n=a+d/2;n<o&&h<r;n+=d){let r=n+(p()-.5)*d*.9,i=t+(p()-.5)*d*.9,a=p(),o=!1,s=!1;for(let e of u)if(en(e.box,r,i,.3)){if(en(e.box,r,i,0)&&e.inside(r,i)){o=!0;break}!s&&(e.inside(r+.25,i)||e.inside(r-.25,i)||e.inside(r,i+.25)||e.inside(r,i-.25))&&(s=!0)}if(o)continue;let c=(s?.1:.075)+p()*.04,l=(s?1.05:.62)+p()*.3,g=B([128,128,128],(p()-.5)*.24+(s?.06:0),(p()-.35)*.9);m.cx=r,m.cz=i,ke(e,f,Math.floor(a*4),r,0,i,c,m,2,s?.5:.35,a*6.28,Le(g),Le(g),Le(g),l,p()),h++}return h}function nn(e,t){return t?{minX:Math.min(e.minX,t.minX),maxX:Math.max(e.maxX,t.maxX),minZ:Math.min(e.minZ,t.minZ),maxZ:Math.max(e.maxZ,t.maxZ),maxH:Math.max(e.maxH??0,t.maxH??0)}:e}var rn={minX:0,maxX:10,minZ:0,maxZ:8};function an(e){let t=1/0,n=-1/0,r=1/0,i=-1/0,a=(e,a,o,s)=>{[e,a,o,s].every(Number.isFinite)&&(t=Math.min(t,e),r=Math.min(r,a),n=Math.max(n,e+o),i=Math.max(i,a+s))};for(let t of e?.beds??[]){if(!y(t)){let e=C(t.shape);a(e.xM,e.yM,e.wM,e.hM)}for(let e of t.plantings)if(e.kind===`point`)a(e.xM,e.yM,0,0);else{let t=C(e.shape);a(t.xM,t.yM,t.wM,t.hM)}}let o=0;for(let t of e?.structures??[]){for(let e of S(t,12))a(e.xM,e.yM,0,0);Number.isFinite(t.heightM)&&(o=Math.max(o,t.heightM))}return Number.isFinite(t)?(n-t<1&&(n=t+1),i-r<1&&(i=r+1),o>0?{minX:t,maxX:n,minZ:r,maxZ:i,maxH:o}:{minX:t,maxX:n,minZ:r,maxZ:i}):{...rn}}function on(e){return{x:(e.minX+e.maxX)/2,z:(e.minZ+e.maxZ)/2}}function sn(e){return Math.hypot(e.maxX-e.minX,e.maxZ-e.minZ)/2}var cn=Math.PI/180;function ln(e,t,n,r){let i=Math.tan(e*cn/2),a=Math.max(1,t),o=Math.max(1,n),s=Math.max(a*.25,a-(r?r.left+r.right:0));return{tanV:i*Math.max(o*.25,o-(r?r.top+r.bottom:0))/o,tanH:i*s/o}}function un(e,t,n=56,r=.35,i=1.04){let a=Math.max(.5,Math.min(e.maxH??0,14)),o=n*cn,s=[Math.sin(o)*Math.sin(r),Math.cos(o),Math.sin(o)*Math.cos(r)],c=[Math.cos(r),0,-Math.sin(r)],l=[s[1]*c[2]-s[2]*c[1],s[2]*c[0]-s[0]*c[2],s[0]*c[1]-s[1]*c[0]],u=[];for(let t of[e.minX,e.maxX])for(let n of[e.minZ,e.maxZ])for(let e of[0,a*.75])u.push([t,e,n]);let d=on(e),f=[d.x,Math.min(a*.25,3),d.z],p=1;for(let e of u){let n=[e[0]-f[0],e[1]-f[1],e[2]-f[2]],r=n[0]*s[0]+n[1]*s[1]+n[2]*s[2],i=n[0]*c[0]+n[2]*c[2],a=n[0]*l[0]+n[1]*l[1]+n[2]*l[2];p=Math.max(p,r+Math.abs(i)/t.tanH,r+Math.abs(a)/t.tanV)}let m=[-Math.sin(r),0,-Math.cos(r)];for(let e=0;e<24;e++){let e=1/0,n=-1/0,r=1/0,i=-1/0;for(let a of u){let o=[a[0]-f[0],a[1]-f[1],a[2]-f[2]],u=p-(o[0]*s[0]+o[1]*s[1]+o[2]*s[2]);if(u<=.1){p*=1.5,e=NaN;break}let d=(o[0]*c[0]+o[2]*c[2])/(u*t.tanH),m=(o[0]*l[0]+o[1]*l[1]+o[2]*l[2])/(u*t.tanV);e=Math.min(e,d),n=Math.max(n,d),r=Math.min(r,m),i=Math.max(i,m)}if(Number.isNaN(e))continue;let a=(e+n)/2*p*t.tanH,d=(r+i)/2*p*t.tanV/Math.max(.15,Math.cos(o));f=[f[0]+c[0]*a+m[0]*d,f[1],f[2]+c[2]*a+m[2]*d];let h=Math.max((n-e)/2,(i-r)/2);p*=.35+.65*h}return p*=i,{position:[f[0]+s[0]*p,f[1]+s[1]*p,f[2]+s[2]*p],target:f}}function dn(e,t,n,r){let i=r.xM-n.xM,a=r.yM-n.yM,o=i*i+a*a,s=o>0?Math.max(0,Math.min(1,((e-n.xM)*i+(t-n.yM)*a)/o)):0;return Math.hypot(e-(n.xM+i*s),t-(n.yM+a*s))}function fn(e,t,n){let r=!1;for(let i=0,a=n.length-1;i<n.length;a=i++){let o=n[i],s=n[a];o.yM>t!=s.yM>t&&e<(s.xM-o.xM)*(t-o.yM)/(s.yM-o.yM)+o.xM&&(r=!r)}return r}function pn(e,t,n){let r=1/0;for(let i of n.discs)r=Math.min(r,Math.hypot(e-i.x,t-i.z)-i.r);for(let i of n.polys)if(!(i.length<2)){if(i.length>=3&&fn(e,t,i))return-1;for(let n=0,a=i.length-1;n<i.length;a=n++)r=Math.min(r,dn(e,t,i[a],i[n]))}return r}function mn(e,t,n){let r=on(e),i=t.focus??r,a=.5,o=Math.hypot(e.maxX-e.minX,e.maxZ-e.minZ),s=null;for(let r=e.minX+.6;r<=e.maxX-.6;r+=a)for(let c=e.minZ+.6;c<=e.maxZ-.6;c+=a){let e=pn(r,c,t);if(e<1)continue;let a=i.x-r,l=i.z-c,u=Math.hypot(a,l);if(u<3)continue;let d=!0,f=a/u,p=l/u;for(let e of[0,.44,-.44])for(let n=1;n<=6&&d&&!(e!==0&&n>4);n++){let i=n*.5,a=Math.cos(e),o=Math.sin(e);pn(r+(f*a-p*o)*i,c+(f*o+p*a)*i,t)<(e===0?.25:.1)&&(d=!1)}if(!d)continue;let m=n??o*.75,h=Math.min(u,m)+.15*Math.max(0,u-m)+Math.min(e,2.5)*1.5;(!s||h>s.s)&&(s={x:r,z:c,s:h})}if(!s)return{position:[r.x,1.6,e.maxZ+1.5],target:[r.x,.9,r.z]};let c=i.x-s.x,l=i.z-s.z,u=Math.hypot(c,l)||1,d=Math.min(u,12);return{position:[s.x,1.6,s.z],target:[s.x+c/u*d,1.15,s.z+l/u*d]}}function hn(e){let{scene:t,world:n,cardU:r,high:i}=e,a={...r,...e.grassColor?{uGrassColor:e.grassColor}:{}},o=e.track(qt(a,{lit:i,a2c:e.a2c,world:n})),s=i?e.track(Jt(a,n)):null,c=e.track(Xt({lit:i,world:n,exposure:r.uExposure}));function l(e){let n=Yt(),r=new Fe(new Float32Array(e*16),16,1);r.setUsage(De),n.setAttribute(`iA`,new Ze(r,4,0)),n.setAttribute(`iB`,new Ze(r,4,4)),n.setAttribute(`iC`,new Ze(r,4,8)),n.setAttribute(`iD`,new Ze(r,4,12));let a=new we(new Float32Array(e*4),4);a.setUsage(De),n.setAttribute(`iUv`,a);let c=new Ne(n,o);return c.frustumCulled=!1,c.visible=!1,i&&(c.castShadow=!0,c.receiveShadow=!0,c.customDepthMaterial=s),t.add(c),{mesh:c,geo:n,inter:r,uv:a,cap:e}}let u=l(1024),d=null,f=Re(),p=[],m=0,h=null,g=``,_=0;function v(e){if(e.woodKey===g||(g=e.woodKey,h&&=(t.remove(h),h.geometry.dispose(),null),_=0,e.woody.length===0))return;let n=e.woody.map(e=>tt(e.look,e.state).leaves),r=Ge(e.skeletons,e.woody,n);if(r.triangles===0)return;let a=new N;a.setAttribute(`position`,new R(r.position,3)),a.setAttribute(`normal`,new R(r.normal,3)),a.setAttribute(`color`,new R(r.color,3)),a.setAttribute(`aWind`,new R(r.wind,2)),a.setIndex(new R(r.index,1)),a.computeBoundingSphere(),h=new Ne(a,c),h.castShadow=i,h.receiveShadow=i,t.add(h),_=r.triangles}function y(){let e=d?.n??0,n=e+m;if(n>u.cap){let e=u.cap;for(;e<n;)e*=2;t.remove(u.mesh),u.geo.dispose(),u=l(e)}let r=u.inter.array;d&&e&&r.set(d.data.subarray(0,e*16),0),m&&r.set(f.data.subarray(0,m*16),e*16),u.inter.clearUpdateRanges(),u.inter.addUpdateRange(0,Math.max(1,n)*16),u.inter.needsUpdate=!0,u.geo.instanceCount=n,u.mesh.visible=n>0}let b=null;function x(e,t,n,r){let i=e.sheets.map(e=>r(e));for(let r=0;r<e.n;r++){let a=i[e.sheet[r]],o=(n+r)*4;if(!a){t[o]=t[o+1]=t[o+2]=t[o+3]=0;continue}let s=e.variant[r],c=a[2]/2,l=a[3]/2;t[o]=a[0]+(s&1)*c,t[o+1]=a[1]+(s>>1)*l,t[o+2]=c,t[o+3]=l}}function S(e){b=e;let t=u.uv.array,n=d?.n??0;d&&x(d,t,0,e),m&&x(f,t,n,e);let r=n+m;u.uv.clearUpdateRanges(),u.uv.addUpdateRange(0,Math.max(1,r)*4),u.uv.needsUpdate=!0}function ee(e,t){d=e.clumps;let n=[t?.beds,t?.structures];(n[0]!==p[0]||n[1]!==p[1])&&(p=n,f=Re(f),f.n=0,m=t?tn(f,t,{bounds:an(t),nicer:i}):0),v(e),y(),b&&S(b)}function te(e,t){let n=r.uGrassElev;n.value=1-Math.min(1,Math.max(0,(e-38)/30));let a=r.uGrassFade.value,o=Math.min(1.8,Math.max(1,t/30));a[0]=(i?14:9)*o,a[1]=(i?30:21)*o}return{write:ee,writeUvs:S,frame:te,stats:()=>({clumps:d?.n??0,grass:m,woodTriangles:_}),dispose(){u.geo.dispose(),h?.geometry.dispose()}}}var gn=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},_n=[38,52],vn=[44,62];function yn(e,t,n){return gn(t,n,e)}var bn=4 .toFixed(1),xn=.012;function Sn(e,t){kt(e,t);let n=e.onBeforeCompile;e.onBeforeCompile=(e,t)=>{n(e,t),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute float aTile;
varying float vTile;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
  vTile = aTile;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying float vTile;`).replace(`#include <map_fragment>`,`#ifdef USE_MAP
  float tid = floor(vTile + 0.5);
  vec2 tOrg = vec2(mod(tid, ${bn}), floor(tid / ${bn})) / ${bn};
  vec2 tUv = tOrg + (fract(vMapUv) * ${(1-2*xn).toFixed(4)} + ${xn.toFixed(4)}) / ${bn};
  vec4 sampledDiffuseColor = textureGrad(map, tUv, dFdx(vMapUv) / ${bn}, dFdy(vMapUv) / ${bn});
  diffuseColor *= sampledDiffuseColor;
#endif`)},e.customProgramCacheKey=()=>`worldLight1|structAtlas1`,e.needsUpdate=!0}function Cn(e,t){let n=new Pe({color:`#ffffff`,map:t,vertexColors:!0,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),r=new Pe({color:`#ffffff`,map:t,vertexColors:!0,alphaTest:.45,side:2});return Sn(n,e),Sn(r,e),{opaque:n,cutout:r,dispose(){n.dispose(),r.dispose()}}}var wn=Tn([.45,-1,.3]);function Tn(e){let t=Math.hypot(e[0],e[1],e[2])||1;return[e[0]/t,e[1]/t,e[2]/t]}function En(e,t,n){let r=l({azimuthDeg:e},n),i=t*Math.PI/180,a=Math.cos(i);return[r.x*a,Math.sin(i),r.y*a]}var Dn=2.5;function On(){let e=wn,t=[-e[0],-e[1],-e[2]],n=Math.asin(t[1])*180/Math.PI,r=1/Math.tan(n*Math.PI/180),i=Math.hypot(e[0],e[2])||1;return{toSun:t,elevationDeg:n,sunColor:`#fff3dc`,sunIntensity:1.6,hemiSky:`#eaf3ff`,hemiGround:`#5d6a3a`,hemiIntensity:1.6,skyTop:`#9cc3e4`,skyMid:`#c3dbea`,skyHorizon:`#dfe9e4`,lightLevel:1,shadowDir:[e[0]/i*Math.min(r,.5),e[2]/i*Math.min(r,.5)],shadowFade:1,day:!0,fixed:!0}}var kn=[{el:-12,sun:`#6f7fa8`,sunI:0,sky:`#47567a`,ground:`#232a22`,hemiI:.7,top:`#121a2e`,mid:`#1f2b45`,hor:`#33415c`,level:.34},{el:-4,sun:`#c48a7a`,sunI:0,sky:`#7b7f9e`,ground:`#2f3527`,hemiI:.9,top:`#2f3f63`,mid:`#6a6f8d`,hor:`#c49c8e`,level:.48},{el:2,sun:`#ff9d5c`,sunI:.55,sky:`#d9c3c0`,ground:`#4a4a30`,hemiI:1.15,top:`#5f82b0`,mid:`#c9a6a2`,hor:`#f4b98a`,level:.66},{el:10,sun:`#ffc78c`,sunI:1.25,sky:`#e6e3e6`,ground:`#57623a`,hemiI:1.4,top:`#7ea6cf`,mid:`#c4d0dc`,hor:`#f1d7b8`,level:.86},{el:25,sun:`#fff0d6`,sunI:1.6,sky:`#eaf3ff`,ground:`#5d6a3a`,hemiI:1.55,top:`#94bde2`,mid:`#c3dbea`,hor:`#e0e9e2`,level:.97},{el:50,sun:`#fff6e6`,sunI:1.7,sky:`#eef5ff`,ground:`#5d6a3a`,hemiI:1.6,top:`#8db9e2`,mid:`#c0d9ea`,hor:`#dfe9e4`,level:1}];function An(e){let t=e.replace(`#`,``);return[parseInt(t.slice(0,2),16),parseInt(t.slice(2,4),16),parseInt(t.slice(4,6),16)]}function jn(e,t,n){let r=An(e),i=An(t);return`#`+r.map((e,t)=>Math.round(e+(i[t]-e)*n).toString(16).padStart(2,`0`)).join(``)}var Mn=(e,t,n)=>e+(t-e)*n,Nn=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)};function Pn(e){let t=0;for(;t<kn.length-2&&e>kn[t+1].el;)t++;let n=kn[t],r=kn[t+1],i=Math.min(1,Math.max(0,(e-n.el)/(r.el-n.el)));return{sunColor:jn(n.sun,r.sun,i),sunIntensity:Mn(n.sunI,r.sunI,i),hemiSky:jn(n.sky,r.sky,i),hemiGround:jn(n.ground,r.ground,i),hemiIntensity:Mn(n.hemiI,r.hemiI,i),skyTop:jn(n.top,r.top,i),skyMid:jn(n.mid,r.mid,i),skyHorizon:jn(n.hor,r.hor,i),lightLevel:Mn(n.level,r.level,i)}}function Fn(e){if(!e.sunShadows)return On();let t=e.latDeg??47,n=c(e.day,x(e.clockHour,e.day),t),r=n.elevationDeg,i=En(n.azimuthDeg,Math.max(r,.5),e.northDeg),a=Pn(r),o=Math.min(Dn,1/Math.tan(Math.max(r,.5)*Math.PI/180)),s=Math.hypot(i[0],i[2])||1;return{...a,toSun:i,elevationDeg:r,shadowDir:[-i[0]/s*o,-i[2]/s*o],shadowFade:Nn(0,7,r),day:r>0,fixed:!1}}var In=`
float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
float vnoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash12(i), hash12(i + vec2(1.0, 0.0)), u.x), mix(hash12(i + vec2(0.0, 1.0)), hash12(i + vec2(1.0, 1.0)), u.x), u.y);
}
`,Ln=`
varying vec3 vWorld;
varying vec3 vNormalW;
#ifdef USE_VCOLOR
  attribute vec3 color;
  varying vec3 vColor;
#endif
void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorld = wp.xyz;
  vNormalW = normalize(mat3(modelMatrix) * normal);
  #ifdef USE_VCOLOR
    vColor = color;
  #endif
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,Rn=`
  gl_FragColor = vec4(gradeColor(col), 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  gl_FragColor.rgb = applyFog(gl_FragColor.rgb, length(cameraPosition - vWorld));
`,zn=null,Bn=null,Vn=null,Hn=null,Un=[.09,.055,.032];function Wn(e,t,n,r){let i=new k(new Uint8Array(e.buffer,e.byteOffset,e.byteLength),t,t,Te,ve);return i.colorSpace=n?me:``,i.wrapS=i.wrapT=A,i.magFilter=Ue,i.minFilter=Je,i.generateMipmaps=!0,i.anisotropy=r,i.needsUpdate=!0,i}var Gn=e=>{let t=e/255;return t<=.04045?t/12.92:((t+.055)/1.055)**2.4},Kn=256,qn=128;function Jn(e){let t=new k(new Uint8Array(e),1,1,Te,ve);return t.colorSpace=me,t.wrapS=t.wrapT=A,t.needsUpdate=!0,t}var Yn=e=>{let t=window;t.requestIdleCallback?t.requestIdleCallback(e,{timeout:400}):window.setTimeout(e,50)};function Xn(e=4){if(zn)return zn;let t=re(Kn);return zn=Wn(t.data,t.width,!0,e)}function Zn(e,t){return zn||(Yn(()=>t(Xn(e))),Jn([0,0,0,0]))}function Qn(e=4){if(Bn)return Bn;let t=T(qn),n=t.data,r=0,i=0,a=0,o=n.length/4;for(let e=0;e<n.length;e+=4)r+=Gn(n[e]),i+=Gn(n[e+1]),a+=Gn(n[e+2]);return Un=[r/o,i/o,a/o],Bn=Wn(n,t.width,!0,e)}function $n(){if(Vn)return Vn;let e=new Uint8ClampedArray(4096*4),t=[[1,2,.9,.3],[3,-1,.55,1.7],[-2,3,.45,2.4],[5,4,.25,.9],[-6,1,.2,4.1],[2,-7,.15,5.3]];for(let n=0;n<64;n++)for(let r=0;r<64;r++){let i=0,a=0;for(let[e,o,s,c]of t){let t=(e*r+o*n)/64*Math.PI*2+c,l=Math.cos(t)*s;i+=l*e,a+=l*o}let o=(n*64+r)*4;e[o]=128+Math.max(-127,Math.min(127,i*9)),e[o+1]=128+Math.max(-127,Math.min(127,a*9)),e[o+2]=255,e[o+3]=255}return Vn=Wn(e,64,!1,1)}function er(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}var tr=-.012,nr=.12,rr=2048,ir=256;function ar(e=1729){if(Hn)return Hn;let t=document.createElement(`canvas`);t.width=rr,t.height=ir;let n=t.getContext(`2d`);n.fillStyle=`#000`,n.fillRect(0,0,rr,ir);let r=er(e),i=rr,a=ir/2,o=e=>a+(1-(e-tr)/(nr-tr))*a,s=e=>Math.sin(e*Math.PI/180),c=e=>{e(0),e(-2048),e(i)};n.globalCompositeOperation=`lighten`;let l=[r()*6.3,r()*6.3,r()*6.3,r()*6.3],u=e=>{let t=e/i*Math.PI*2;return 1.5+.55*Math.sin(t*2+l[0])+.35*Math.sin(t*5+l[1])+.22*Math.sin(t*11+l[2])+.12*Math.sin(t*23+l[3])};n.fillStyle=`#ff0000`,n.beginPath(),n.moveTo(0,ir);for(let e=0;e<=i;e+=4)n.lineTo(e,o(s(u(e))));n.lineTo(i,ir),n.closePath(),n.fill();for(let e=0;e<260;e++){let e=r()*i,t=o(s(u(e))),a=1.5+r()*2.5;c(r=>{n.beginPath(),n.arc(e+r,t+.5,a,0,Math.PI*2),n.fill()})}let d=e=>`rgb(0,${Math.round(110+145*Math.max(0,Math.min(1,e)))},0)`,f=o(s(.15)),p=0;for(;p<i;){let e=r()<.62,t=e?60+r()*260:40+r()*160;if(e){let e=Math.ceil(t/7);for(let i=0;i<e;i++){let a=i/Math.max(1,e-1),l=p+a*t+(r()-.5)*6,u=o(s(1.3+2.9*Math.sin(Math.PI*a)**.6*(.6+.5*r()))),m=4+r()*6;c(e=>{n.fillStyle=d(.35),n.beginPath(),n.arc(l+e,u+m*.3,m,0,Math.PI*2),n.fill(),n.fillRect(l+e-m,u+m*.3,m*2,f-u),n.fillStyle=d(.75+r()*.25),n.beginPath(),n.arc(l+e-m*.15,u-m*.15,m*.62,0,Math.PI*2),n.fill()})}}else{let e=o(s(.45+r()*.35));if(c(i=>{n.fillStyle=d(.45),n.beginPath(),n.moveTo(p+i,f);for(let a=0;a<=t;a+=3)n.lineTo(p+i+a,e+Math.sin(a*.7+p)*1.2-r()*1.5);n.lineTo(p+i+t,f),n.closePath(),n.fill()}),r()<.6){let e=1+Math.floor(r()*2);for(let i=0;i<e;i++){let e=p+t*(.2+.6*r()),i=14+r()*20,a=o(s(.75+r()*.4)),l=a-(5+r()*6);c(t=>{n.fillStyle=`rgb(0,0,140)`,n.fillRect(e+t,a,i,f-a),n.fillStyle=`rgb(0,0,255)`,n.beginPath(),n.moveTo(e+t-2,a+.5),n.lineTo(e+t+i*.5,l),n.lineTo(e+t+i+2,a+.5),n.closePath(),n.fill()})}}if(r()<.5){let e=p+t*r(),i=o(s(4+r()*2));c(t=>{n.fillStyle=d(.5),n.beginPath(),n.ellipse(e+t,(i+f)/2,3.2,(f-i)/2,0,0,Math.PI*2),n.fill(),n.fillStyle=d(.9),n.beginPath(),n.ellipse(e+t-.8,(i+f)/2-2,1.6,(f-i)/2-2,0,0,Math.PI*2),n.fill()})}}p+=t}n.fillStyle=d(.3),n.fillRect(0,f,i,ir-f),n.globalCompositeOperation=`source-over`;let m=document.createElement(`canvas`);m.width=i,m.height=a;let h=m.getContext(`2d`);h.globalCompositeOperation=`lighten`;let g=(e,t,n,r,a)=>{for(let o of[0,-2048,i]){let i=h.createRadialGradient(e+o,t,0,e+o,t,n);i.addColorStop(0,a),i.addColorStop(.55,a.replace(/,1\)$/,`,0.75)`)),i.addColorStop(1,a.replace(/,1\)$/,`,0)`)),h.save(),h.translate(e+o,t),h.scale(1,r/n),h.translate(-(e+o),-t),h.fillStyle=i,h.fillRect(e+o-n,t-n,n*2,n*2),h.restore()}};for(let e=0;e<22;e++){let e=r()*i,t=.06+r()*.7,n=a-Math.sqrt(t)*a,o=(16+r()*40)*(1-.55*Math.sqrt(t)),s=7+Math.floor(r()*9);for(let t=0;t<s;t++){let t=(r()-.5)*2,i=e+t*o*1.6,a=o*(.22+.3*r())*(1-.45*Math.abs(t)),s=n-a*(.35+.7*r())*(1-.5*Math.abs(t));g(i,s,a,a*.62,`rgba(255,0,0,1)`),g(i-a*.08,s-a*.25,a*.72,a*.42,`rgba(0,255,0,1)`)}}h.globalCompositeOperation=`source-over`,n.drawImage(m,0,0);let _=new xe(t);return _.colorSpace=``,_.wrapS=A,_.wrapT=ge,_.magFilter=Ue,_.minFilter=Ue,_.generateMipmaps=!1,Hn=_}function or(){return{uTop:{value:new M(`#94bde2`)},uMid:{value:new M(`#c3dbea`)},uHorizon:{value:new M(`#dfe9e4`)},uNight:{value:0},uSunVis:{value:1},uPano:{value:null},uPanoTurn:{value:0}}}function sr(e,t){return new z({uniforms:{...e,...t},defines:{PANO_H0:tr.toFixed(4),PANO_H1:nr.toFixed(4)},vertexShader:`
      varying vec3 vDir;
      void main() {
        vDir = position;
        vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        gl_Position = p.xyww; // on the far plane
      }
    `,fragmentShader:`
      ${Ot}
      ${At}
      ${In}
      uniform vec3 uTop;
      uniform vec3 uMid;
      uniform vec3 uHorizon;
      uniform float uNight;
      uniform float uSunVis;
      uniform sampler2D uPano;
      uniform float uPanoTurn;
      varying vec3 vDir;
      void main() {
        vec3 d = normalize(vDir);
        float h = d.y;
        vec3 c = mix(uHorizon, uMid, smoothstep(0.0, 0.22, h));
        c = mix(c, uTop, smoothstep(0.18, 0.9, h));
        vec3 sd = normalize(uSunDir);
        float s = max(dot(d, sd), 0.0);
        // a low sun warms its side of the horizon (Mie-ish), and the haze around it
        float az = max(dot(normalize(d.xz + 1e-5), normalize(sd.xz + 1e-5)), 0.0);
        float low = 1.0 - smoothstep(0.05, 0.45, sd.y);
        vec3 sunC = uSunColor / max(max(uSunColor.r, uSunColor.g), 1e-3);
        c += sunC * (pow(az, 5.0) * (1.0 - smoothstep(0.0, 0.32, h)) * 0.32 * low + pow(s, 7.0) * 0.1) * uSunVis;
        // stars
        if (uNight > 0.01) {
          vec3 q = floor(d * 380.0);
          float st = step(0.9982, hash12(q.xy + q.z * 17.0));
          c += vec3(st * uNight * smoothstep(0.04, 0.3, h) * 0.8);
        }
        float u = atan(d.x, d.z) / 6.2831853 + 0.5 + uPanoTurn;
        // clouds
        float ce = clamp(h / 0.6, 0.0, 1.0);
        vec3 cl = texture2D(uPano, vec2(u, 0.505 + 0.49 * sqrt(ce))).rgb;
        float dens = smoothstep(0.08, 0.75, cl.r) * smoothstep(0.015, 0.09, h) * (1.0 - 0.6 * uNight);
        vec3 lit = mix(uMid, vec3(1.0), 0.55) * (0.55 + 0.45 * (1.0 - uNight)) + sunC * 0.25 * uSunVis;
        vec3 shade = mix(uHorizon, uMid, 0.4) * 0.82;
        vec3 cloudC = mix(shade, lit, clamp(cl.g * 1.2, 0.0, 1.0));
        cloudC = mix(cloudC, uHorizon, 1.0 - smoothstep(0.0, 0.18, h)); // far clouds melt into the haze
        c = mix(c, cloudC, clamp(dens * 0.9, 0.0, 1.0));
        // sun disc over the clouds
        c += sunC * (smoothstep(0.99955, 0.99985, s) * 2.0 + pow(s, 90.0) * 0.4) * uSunVis * (1.0 - dens * 0.7);
        // horizon panorama: far hills, houses, near trees, each in its own haze
        float t = (h - PANO_H0) / (PANO_H1 - PANO_H0);
        if (t < 1.0) {
          vec3 p = texture2D(uPano, vec2(u, 0.004 + 0.49 * clamp(t, 0.0, 1.0))).rgb;
          vec3 amb = uSkyColor * 2.2 + uSunColor * 1.2;
          vec3 farC = mix(vec3(0.05, 0.075, 0.06) * amb, uHorizon, 0.52);
          float nk = smoothstep(0.43, 1.0, p.g);
          float grain = 0.82 + 0.3 * vnoise(vec2(u * 1400.0, t * 60.0));
          vec3 nearC = mix(vec3(0.022, 0.04, 0.018), vec3(0.06, 0.09, 0.035), nk) * amb * grain;
          nearC = mix(nearC, uHorizon, 0.2 + 0.35 * (1.0 - smoothstep(0.02, 0.3, t)));
          vec3 roofC = mix(vec3(0.19, 0.07, 0.045), vec3(0.32, 0.3, 0.27), step(p.b, 0.75)) * amb;
          roofC = mix(roofC, uHorizon, 0.45);
          c = mix(c, farC, smoothstep(0.35, 0.65, p.r));
          c = mix(c, roofC, smoothstep(0.3, 0.5, p.b));
          c = mix(c, nearC, smoothstep(0.25, 0.45, p.g));
        }
        gl_FragColor = vec4(gradeColor(c), 1.0);
        #include <colorspace_fragment>
        // below the horizon: exactly the fog colour, so the lawn's far edge melts in
        gl_FragColor.rgb = mix(gl_FragColor.rgb, uFogColor, 1.0 - smoothstep(PANO_H0, PANO_H0 + 0.012, h));
      }
    `,side:1,depthWrite:!1,depthTest:!1,fog:!1,toneMapped:!1})}function cr(){return{uLawnTile:{value:null},uLawnBase:{value:new M(`#6b8f47`)},uGarden:{value:new fe(0,0,10,10)}}}function lr(e,t){return new z({uniforms:{...e,...t},vertexShader:Ln,fragmentShader:`
      ${Ot}
      ${At}
      ${In}
      uniform sampler2D uLawnTile;
      uniform vec3 uLawnBase;
      uniform vec4 uGarden;
      varying vec3 vWorld;
      varying vec3 vNormalW;
      vec4 tileAt(vec2 p, float size, float a) {
        float c = cos(a), s = sin(a);
        return texture2D(uLawnTile, vec2(c * p.x - s * p.y, s * p.x + c * p.y) / size);
      }
      void main() {
        vec2 p = vWorld.xz;
        float dist = length(cameraPosition - vWorld);
        vec2 q = max(uGarden.xy - p, p - uGarden.zw);
        float outside = length(max(q, 0.0));
        // detail texturing like the plan: two base layers + a close-up layer that fades with distance
        vec3 col = uLawnBase;
        vec4 a = tileAt(p, 6.3, 0.0);
        vec4 b = tileAt(p + 3.7, 14.9, 0.66);
        col = mix(col, a.rgb, min(1.0, a.a * 1.3));
        col = mix(col, b.rgb, min(1.0, b.a * 0.95));
        float near = 1.0 - smoothstep(5.0, 26.0, dist);
        if (near > 0.0) {
          vec4 f = tileAt(p + 1.3, 1.7, 1.31);
          col = mix(col, f.rgb, min(1.0, f.a * 1.2) * near);
        }
        // mowing stripes: blades bent toward or away from you (they flip as you walk round)
        float inG = 1.0 - smoothstep(-0.2, 0.6, outside);
        vec2 vd = normalize(cameraPosition.xz - p + 1e-4);
        float stripe = smoothstep(-0.15, 0.15, sin(p.x * 3.14159 / 1.15));
        col *= 1.0 + inG * (stripe - 0.5) * 0.085 * vd.y;
        // the neighbours' lawn, then fields with hedgerows, fading into the haze
        if (outside > 0.3) {
          float n1 = vnoise(p * 0.11);
          float n2 = vnoise(p * 0.023 + 7.0);
          vec3 neigh = col * mix(vec3(1.06, 1.0, 0.86), vec3(0.9, 1.02, 0.92), n2) * (0.92 + 0.16 * n1);
          col = mix(col, neigh, smoothstep(0.3, 2.5, outside));
          vec2 g = p / vec2(46.0, 33.0) + vec2(vnoise(p * 0.013), vnoise(p * 0.017 + 3.0)) * 0.5;
          vec2 cell = floor(g);
          vec2 fr = fract(g);
          float hsh = hash12(cell);
          vec3 field = uLawnBase * mix(vec3(0.97, 1.03, 0.92), vec3(1.12, 1.06, 0.78), step(0.62, hsh));
          field = mix(field, uLawnBase * vec3(0.88, 0.97, 0.86), step(hsh, 0.25));
          field = mix(field, uLawnBase * vec3(1.5, 1.0, 0.9) * 0.7, step(0.92, hsh)); // a ploughed one
          field *= 0.94 + 0.12 * vnoise(p * 0.21 + hsh * 50.0);
          float edge = min(min(fr.x, 1.0 - fr.x) * 46.0, min(fr.y, 1.0 - fr.y) * 33.0);
          field = mix(field * vec3(0.8, 0.88, 0.78), field, smoothstep(0.3, 1.0, edge)); // field margins
          col = mix(col, field, smoothstep(10.0, 26.0, outside));
        }
        float ao = groundAO(vWorld);
        // lusher and a bit bluer in the canopy's shade
        col = mix(col, col * vec3(0.82, 1.0, 0.86), (1.0 - ao) * 0.7);
        vec4 lm = lightmapAt(vWorld);
        float ndl = max(uSunDir.y, 0.0);
        vec3 hemi = mix(uGroundColor, uSkyColor, 0.75 + 0.25 * vNormalW.y);
        col = col * (uSunColor * ndl * lm.r + hemi * ao);
        ${Rn}
      }
    `,fog:!1})}function ur(e){if(Bn)return{uSoilTile:{value:Bn},uSoilMean:{value:new M(...Un)}};let t={uSoilTile:{value:Jn([128,128,128,255])},uSoilMean:{value:new M(.2159,.2159,.2159)}};return Yn(()=>{let n=t.uSoilTile.value;t.uSoilTile.value=Qn(),t.uSoilMean.value.setRGB(...Un),n?.dispose(),e?.()}),t}function dr(e,t){return new z({uniforms:{...e,...t},defines:{USE_VCOLOR:``},vertexShader:Ln,fragmentShader:`
      ${Ot}
      ${At}
      ${In}
      uniform sampler2D uSoilTile;
      uniform vec3 uSoilMean;
      varying vec3 vWorld;
      varying vec3 vNormalW;
      varying vec3 vColor;
      void main() {
        vec3 n = normalize(vNormalW);
        vec2 p = n.y > 0.5 ? vWorld.xz : vec2(vWorld.x + vWorld.z, vWorld.y * 3.0);
        float dist = length(cameraPosition - vWorld);
        vec3 t1 = texture2D(uSoilTile, p / 0.95).rgb / uSoilMean;
        vec3 t2 = texture2D(uSoilTile, p / 3.3 + 0.41).rgb / uSoilMean;
        vec3 detail = mix(t1, vec3(1.0), smoothstep(8.0, 40.0, dist)) * mix(vec3(1.0), t2, 0.45);
        vec3 col = vColor * detail * (0.92 + 0.16 * vnoise(vWorld.xz * 0.7));
        float ao = groundAO(vWorld);
        float vis = n.y > 0.5 ? lightmapAt(vWorld).r : sunVisibility(vWorld);
        float ndl = max(dot(n, uSunDir), 0.0);
        vec3 hemi = mix(uGroundColor, uSkyColor, n.y * 0.5 + 0.5);
        col = col * (uSunColor * ndl * vis + hemi * ao);
        ${Rn}
      }
    `,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,fog:!1})}function fr(){return{uRipple:{value:$n()},uSkyTop:{value:new M(`#94bde2`)},uSkyHorizon:{value:new M(`#dfe9e4`)}}}function pr(e,t){return new z({uniforms:{...e,...t},defines:{USE_VCOLOR:``},vertexShader:Ln,fragmentShader:`
      ${Ot}
      ${At}
      uniform sampler2D uRipple;
      uniform vec3 uSkyTop;
      uniform vec3 uSkyHorizon;
      varying vec3 vWorld;
      varying vec3 vNormalW;
      varying vec3 vColor;
      void main() {
        vec3 n0 = normalize(vNormalW);
        float ao = groundAO(vWorld);
        float vis = sunVisibility(vWorld);
        vec3 col;
        if (n0.y < 0.6) {
          // pool walls / banks: plain lit tint
          vec3 hemi = mix(uGroundColor, uSkyColor, n0.y * 0.5 + 0.5);
          col = vColor * (uSunColor * max(dot(n0, uSunDir), 0.0) * vis + hemi * ao);
        } else {
          vec2 p = vWorld.xz;
          vec2 r1 = texture2D(uRipple, p * 0.31 + vec2(uTime * 0.021, uTime * 0.013)).rg * 2.0 - 1.0;
          vec2 r2 = texture2D(uRipple, p * 0.83 + vec2(-uTime * 0.017, uTime * 0.027)).rg * 2.0 - 1.0;
          vec2 sl = (r1 + r2 * 0.6) * 0.16;
          vec3 n = normalize(vec3(sl.x, 1.0, sl.y));
          vec3 V = normalize(cameraPosition - vWorld);
          float cosT = clamp(dot(n, V), 0.0, 1.0);
          float F = 0.03 + 0.97 * pow(1.0 - cosT, 5.0);
          vec3 R = reflect(-V, n);
          vec3 skyR = mix(uSkyHorizon, uSkyTop, smoothstep(0.0, 0.6, R.y));
          // depth: the vertex tint, darker toward the middle and under the banks (AO)
          vec3 hemi = mix(uGroundColor, uSkyColor, 0.8);
          vec3 deep = vColor * (hemi * (0.55 + 0.45 * ao) + uSunColor * max(uSunDir.y, 0.0) * vis * 0.35);
          col = mix(deep, skyR * (0.55 + 0.45 * ao), F * 0.9);
          float gl = pow(max(dot(R, uSunDir), 0.0), 220.0);
          col += uSunColor * (gl * 6.0 + pow(max(dot(R, uSunDir), 0.0), 24.0) * 0.12) * vis;
          col *= 0.75 + 0.25 * ao;
        }
        ${Rn}
      }
    `,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,fog:!1})}function mr(e,t,n){let r=Math.max(2,e.maxH??0),i=Math.min(25,Math.max(4,r*2.5)),a=e.minX-i,o=e.minZ-i,s=e.maxX-e.minX+2*i,c=e.maxZ-e.minZ+2*i,l=Math.max(.5,Math.min(t,n/Math.max(s,c))),u=Math.max(8,Math.min(n,Math.ceil(s*l))),d=Math.max(8,Math.min(n,Math.ceil(c*l)));return{x0:a,z0:o,w:u/l,d:d/l,px:u,pz:d,pxPerM:l}}function hr(e,t){let n=e[1];if(!(n>.01))return null;let r=Math.hypot(e[0],e[2])||1e-9,i=Math.min(12,r/n)*t;return{dxM:-e[0]/r*i,dyM:-e[2]/r*i}}function gr(e,t,n){if(e.kind===`disc`)return e.cx*t+e.cy*n+e.r;let r=-1/0;for(let i of e.pts)r=Math.max(r,i.xM*t+i.yM*n);return r}var _r=.45,vr=()=>typeof document<`u`&&typeof document.createElement==`function`;function yr(e,t){let n=document.createElement(`canvas`);n.width=e,n.height=t;let r=n.getContext(`2d`);return r?{c:n,g:r}:null}function br(){let e=document.createElement(`canvas`);e.width=e.height=64;let t=e.getContext(`2d`),n=t.createRadialGradient(32,32,0,32,32,32);return n.addColorStop(0,`rgba(0,0,0,1)`),n.addColorStop(.35,`rgba(0,0,0,0.78)`),n.addColorStop(.7,`rgba(0,0,0,0.3)`),n.addColorStop(1,`rgba(0,0,0,0)`),t.fillStyle=n,t.fillRect(0,0,64,64),e}function xr(e,t){let n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)}function Sr(){let e=0,t=0,n=null,r=null,i=null,a=null,o=null,c=null,l=null,u=``,d=vr()&&`filter`in(document.createElement(`canvas`).getContext(`2d`)??{});function f(s,d){return vr()?s===e&&d===t&&n&&r&&i&&a&&o&&c?!0:(e=s,t=d,n=yr(s,d),r=yr(s,d),i=yr(s,d),a=yr(s,d),o=yr(s,d),c=yr(s,d),l??=br(),u=``,!!(n&&r&&i&&a&&o&&c)):!1}function p(e,t,n,r){e.save(),e.setTransform(1,0,0,1,0,0),e.globalCompositeOperation=r,n>.3&&d?(e.filter=`blur(${n.toFixed(2)}px)`,e.drawImage(t,0,0),e.filter=`none`):e.drawImage(t,0,0),e.restore()}function m(e,t){e.setTransform(t.pxPerM,0,0,t.pxPerM,-t.x0*t.pxPerM,-t.z0*t.pxPerM)}function h(n,r){n.setTransform(1,0,0,1,0,0),n.globalCompositeOperation=`source-over`,n.globalAlpha=1,n.fillStyle=r,n.fillRect(0,0,e,t)}function g(e){let t=e.rect,n=i.g;h(n,`#fff`);let a=r.g;h(a,`#fff`),m(a,t);let o=l;for(let t of e.ao.discs)!(t.r>.01)||!(t.k>0)||(a.globalAlpha=Math.min(1,t.k),a.drawImage(o,t.x-t.r,t.z-t.r,t.r*2,t.r*2));a.globalAlpha=1,a.lineJoin=`round`,a.lineCap=`round`;for(let t of e.ao.edges)if(!(t.pts.length<2)){a.beginPath(),a.moveTo(t.pts[0].xM,t.pts[0].yM);for(let e=1;e<t.pts.length;e++)a.lineTo(t.pts[e].xM,t.pts[e].yM);t.closed!==!1&&a.closePath(),t.fill&&t.fill>0&&(a.fillStyle=`rgba(0,0,0,${Math.min(1,t.fill)})`,a.fill()),a.strokeStyle=`rgba(0,0,0,${Math.min(1,t.k)})`,a.lineWidth=t.w,a.stroke()}p(n,r.c,Math.max(1,t.pxPerM*.18),`multiply`),u=e.aoKey}function _(e,t,n){let i=e.rect;h(t,`#fff`),h(n,`#000`);let a=t=>hr(e.toSun,t),o=Math.max(0,Math.min(1,e.shadowFade));if(o<=.01||!a(1))return;let c=e.toSun[1],l=Math.hypot(e.toSun[0],e.toSun[2])||1e-9,u=Math.max(c/l,1/12),d=-e.toSun[0]/l,f=-e.toSun[2]/l,g=r.g;for(let n of[0,1]){h(g,`#fff`),m(g,i);let c=!1;for(let t of e.casters)if(n===1!==e.built.has(t.id)&&(g.beginPath(),s(t,a,g)&&(c=!0,g.fillStyle=`rgba(0,0,0,${(Math.min(1,t.opacity)*o*.92).toFixed(3)})`,g.fill(`nonzero`),t.kind===`disc`&&t.baseM>0&&t.r>.8))){let e=a((t.baseM+t.topM)/2),n=t.cx+e.dxM,r=t.cy+e.dyM,i=Math.min(14,Math.round(t.r*3));g.fillStyle=`rgba(255,255,255,${(.32*o).toFixed(3)})`;for(let e=0;e<i;e++){let i=xr(t.cx+e,t.cy)*Math.PI*2,a=Math.sqrt(xr(t.cy+e,t.cx-e))*t.r*.85,o=t.r*(.06+.08*xr(e,t.r));g.beginPath(),g.arc(n+Math.cos(i)*a,r+Math.sin(i)*a,o,0,Math.PI*2),g.fill()}}c&&p(t,r.c,i.pxPerM*(n===0?.06:.3),`multiply`)}let _=n;m(_,i),_.globalCompositeOperation=`lighten`;let v=e=>{let t=Math.round(Math.max(0,Math.min(1,e/16))*255);return`rgb(${t},${t},${t})`};for(let t of e.casters){if(t.opacity<.3)continue;let e=gr(t,d,f),n,r;if(t.kind===`disc`)n=t.cx,r=t.cy;else{n=0,r=0;for(let e of t.pts)n+=e.xM,r+=e.yM;n/=t.pts.length,r/=t.pts.length}let o=e-(n*d+r*f),c=n+d*o,l=r+f*o,p=t.topM/u,m=_.createLinearGradient(c,l,c+d*p,l+f*p),h=Math.min(t.topM,_r);m.addColorStop(0,v(t.topM)),m.addColorStop(Math.max(0,Math.min(1,(t.topM-h)/Math.max(t.topM,.001))),v(h)),m.addColorStop(1,v(h)),_.save(),_.beginPath(),_.rect(i.x0,i.z0,i.w,i.d),b(t,_),_.clip(`evenodd`),_.beginPath(),s(t,a,_)&&(_.fillStyle=m,_.fill(`nonzero`)),_.restore(),t.baseM>.05&&(_.beginPath(),b(t,_),_.fillStyle=v(t.baseM),_.fill())}_.globalCompositeOperation=`source-over`}return{lastMs:0,bake(r){let s=performance.now();if(!f(r.rect.px,r.rect.pz))return null;u!==r.aoKey&&g(r),_(r,n.g,a.g);let l=c.g,d=o.g;h(l,`#000`),l.globalCompositeOperation=`lighter`;for(let[r,s]of[[n,`#f00`],[i,`#0f0`],[a,`#00f`]])h(d,`#000`),d.drawImage(r.c,0,0),d.globalCompositeOperation=`multiply`,d.fillStyle=s,d.fillRect(0,0,e,t),d.globalCompositeOperation=`source-over`,l.drawImage(o.c,0,0);return l.globalCompositeOperation=`source-over`,this.lastMs=performance.now()-s,c.c},dispose(){n=r=i=a=o=c=null,e=t=0}}}function Cr(e){let t=window.devicePixelRatio||1;return e===`real`?{maxPixelRatio:1.5,msaa:!1,shadowMap:0,anisotropy:8,atlasMax:yt,atlasSoft:2048,minScale:.6}:e===`high`?{maxPixelRatio:2,msaa:!0,shadowMap:0,anisotropy:4,atlasMax:yt,atlasSoft:2048,minScale:.6}:{maxPixelRatio:1.5,msaa:t<1.5,shadowMap:0,anisotropy:2,atlasMax:vt,atlasSoft:1024,minScale:.75}}var wr=45,Tr=.46,Er=.19,Dr=[1,.85,.7],Or=20,kr=22,Ar=13;function jr(e,t=!1){if(e.triangles===0)return null;let n=new N;return n.setAttribute(`position`,new j(e.position.subarray(0,e.triangles*9),3)),n.setAttribute(`normal`,new j(e.normal.subarray(0,e.triangles*9),3)),n.setAttribute(`color`,new j(e.color.subarray(0,e.triangles*9),3)),t&&e.uv&&e.tile&&(n.setAttribute(`uv`,new j(e.uv.subarray(0,e.triangles*6),2)),n.setAttribute(`aTile`,new j(e.tile.subarray(0,e.triangles*3),1))),n.computeBoundingSphere(),n}function Mr(){return null}function Nr(e){let t=e.capabilities.maxTextureSize,n=``;try{let t=e.getContext(),r=t.getExtension(`WEBGL_debug_renderer_info`);n=String(t.getParameter(r?r.UNMASKED_RENDERER_WEBGL:t.RENDERER)??``)}catch{}let r=/swiftshader|llvmpipe|softpipe|software|basic render|microsoft basic/i.test(n)||t<4096,i=w(),a=e.extensions,o=Mr(),s=o===`none`?null:Xe({weak:r,phone:i.phone,coarse:i.coarse,halfFloat:a.has(`EXT_color_buffer_float`)||a.has(`EXT_color_buffer_half_float`),maxTextureSize:t,maxSamples:e.capabilities.maxSamples??0},o);return{info:{renderer:n,maxTextureSize:t,weak:r,realTier:s?s.tier:null},real:s}}var Pr=e=>{let t=window;if(t.requestIdleCallback){let n=t.requestIdleCallback(e,{timeout:2e3});return()=>t.cancelIdleCallback?.(n)}let n=window.setTimeout(e,300);return()=>window.clearTimeout(n)},Fr={syncStatic:()=>!1,writeScene(){},gardenChanged(){},gardenSettled(){},boundsChanged(){},applyLight(){},setShowShadows(){},render:()=>({more:!1,ready:!1}),setSize(){},restore(){},dispose(){}};function Ir(t,n){let i=performance.now(),a=n.quality,o=a===`real`,s=a===`high`,c=Cr(a),l=n.onFrame,m;try{m=new he({antialias:c.msaa,alpha:!0,powerPreference:s||o?`high-performance`:`default`,stencil:!o})}catch(e){throw Error(`WebGL is not available, so the 3D view cannot be shown. `+(e instanceof Error?e.message:``),{cause:e})}let h=Nr(m),_=h.info,y=o?h.real:null,b=Math.min(window.devicePixelRatio||1,y?y.maxPixelRatio:c.maxPixelRatio);m.setPixelRatio(b),m.setClearColor(0,0),m.toneMapping=0;let x=c.shadowMap>0;x&&(m.shadowMap.enabled=!0,m.shadowMap.type=1,m.shadowMap.autoUpdate=!1);let C=m.domElement;C.className=`g3d-gl`,t.appendChild(C);let w=new Se;w.fog=new Ke(`#dfe9e4`,60,400);let T=new Ae(wr,1,.1,1e3),re=[],E=e=>(re.push(e),e),D=o?Fr:fe(),O=o?null:D,ue=null,k=!o;function fe(){let e=Dt(),t=new Oe(`#eaf3ff`,`#5d6a3a`,1.6),n=new pe(`#ffffff`,.15),i=new Ee(`#fff3dc`,1.6);w.add(t,n,i,i.target),x&&(i.castShadow=!0,i.shadow.mapSize.set(c.shadowMap,c.shadowMap),i.shadow.bias=-4e-4,i.shadow.normalBias=.03,i.shadow.radius=2.5);let a=or();a.uPano.value=ar();let o=E(sr(e,a)),l=new Be(1,16,8),d=new Ne(l,o);d.renderOrder=-10,d.frustumCulled=!1,w.add(d);let h=cr(),y=Zn(Math.min(s?8:4,m.capabilities.getMaxAnisotropy()),e=>{G||(y!==e&&y.dispose(),y=e,h.uLawnTile.value=e,Z())});h.uLawnTile.value=y;let b=new nt(1,1);b.rotateX(-Math.PI/2);let C=new Ne(b,E(lr(e,h)));C.renderOrder=-2,w.add(C);let re=E(dr(e,ur(()=>!G&&Z()))),ie=fr(),ae={full:Sr(),quick:Sr()},D=0,O=Mt(),oe=E(Ut(O,{lit:s,a2c:s&&c.msaa})),se=x?E(Wt(O)):null,ue=null,k=Et({renderer:m,anisotropy:Math.min(c.anisotropy,m.capabilities.getMaxAnisotropy()),maxSize:Math.min(c.atlasMax,_.maxTextureSize),softSize:Math.min(c.atlasSoft,_.maxTextureSize),minScale:c.minScale,onArrive:()=>Z()}),fe=()=>{ue=k.texture,O.map.value=ue,O.uAtlasSize.value=k.size};fe();function me(e,t){let n=Gt(e),r=new Fe(new Float32Array(t*12),12,1);r.setUsage(De),n.setAttribute(`iA`,new Ze(r,4,0)),n.setAttribute(`iB`,new Ze(r,4,4)),n.setAttribute(`iC`,new Ze(r,4,8));let i=new we(new Float32Array(t*4),4);i.setUsage(De),n.setAttribute(`iUv`,i),n.boundingSphere=new de(new H,1);let a=new Ne(n,oe);return a.visible=!1,x&&(a.receiveShadow=!0,a.castShadow=!0,a.customDepthMaterial=se),w.add(a),{mesh:a,geo:n,inter:r,uv:i,cap:t}}let he=me(2,256),A=me(1,256);Nt(oe,e),se&&Nt(se,e);let j=hn({scene:w,world:e,cardU:O,high:s,a2c:s&&c.msaa,track:E,grassColor:h.uLawnBase});function be(e,t,n){if(t<=e.cap)return e;let r=e.cap;for(;r<t;)r*=2;return w.remove(e.mesh),e.geo.dispose(),me(n,r)}let P=Ye({onUpdate:()=>Z(),anisotropy:Math.min(c.anisotropy,m.capabilities.getMaxAnisotropy())}),Se=Cn(e,P.texture);E(Se.opaque),E(Se.cutout);let Ce=E(new Pe({color:`#ffffff`,vertexColors:!0,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}));kt(Ce,e),jt(Ce);let F=E(pr(e,ie)),Te=[],ke=null,Ae=``,I=0;function je(e,t){let n=JSON.stringify((t??[]).map(e=>e.lawn?null:e.shape));if(e===ke&&n===Ae)return!1;ke=e,Ae=n;for(let e of Te)w.remove(e),e.geometry.dispose();Te=[];let r=qe(e),i=r.ground,a=He(t);I=r.solid.triangles+r.cutout.triangles+r.water.triangles;let o=(e,t,n,r=0)=>{if(!e)return;let i=new Ne(e,t);i.castShadow=x&&n,i.receiveShadow=x,i.renderOrder=r,w.add(i),Te.push(i)};return o(jr(r.solid,!0),Se.opaque,!0),o(jr(r.cutout,!0),Se.cutout,!0),o(jr(i),Ce,!1,-1),o(jr(a),re,!1,-1),o(jr(r.water),F,!1,-1),!0}let L=new Float32Array(64),Le=new Map,Re=0;function z(e){let t=e.slots.length;L.length<t*4&&(L=new Float32Array(Math.max(t*4,L.length*2)));for(let n=0;n<t;n++){let t=e.slots[n],r=k.uv(t.sprite);if(r)Le.set(t.key,t.sprite);else{let e=Le.get(t.key);r=e?k.uv(e):null}let i=n*4;r?(L[i]=r[0],L[i+1]=r[1],L[i+2]=r[2],L[i+3]=r[3]):L[i]=L[i+1]=L[i+2]=L[i+3]=0}}function Ve(e,t){let n=e.uv.array,r=0;for(let e=0;e<t.n;e++){let i=t.slot[e]*4,a=e*4;n[a]=L[i],n[a+1]=L[i+1],n[a+2]=L[i+2],n[a+3]=L[i+3],n[a+2]>0&&r++}return e.uv.clearUpdateRanges(),e.uv.addUpdateRange(0,Math.max(1,t.n)*4),e.uv.needsUpdate=!0,r}function B(e,t,n){e.inter.array.set(t.data.subarray(0,t.n*12)),e.inter.clearUpdateRanges(),e.inter.addUpdateRange(0,Math.max(1,t.n)*12),e.inter.needsUpdate=!0,e.geo.instanceCount=t.n,e.mesh.visible=t.n>0;let r=n.extent,i=e.geo.boundingSphere;r&&(i.center.set((r.minX+r.maxX)/2,r.maxH/2,(r.minZ+r.maxZ)/2),i.radius=Math.hypot(r.maxX-r.minX,r.maxH,r.maxZ-r.minZ)/2+1)}function We(e){z(e),Re=Ve(he,e.stand)+Ve(A,e.quads),j.writeUvs(e=>k.uv(e))}function Ge(e){he=be(he,e.stand.n,2),A=be(A,e.quads.n,1),B(he,e.stand,e),B(A,e.quads,e),We(e),j.write(e,u(p.getState()))}let Ke=null;function Je(e,t){Ke?.(),Ke=Pr(()=>{if(Ke=null,G||!_e||!M)return;let n=M.sprites,r=ee.find(e=>e>t),i=[Ie(_e,1+(e+20)%365,{ageYears:t,nicer:s})];r!==void 0&&i.push(Ie(_e,e,{ageYears:r,nicer:s}));for(let e of i)for(let[t,r]of e)n.has(t)||g?.prefetch(Tt(r))})}let Xe=le.getState().showShadows,Qe=0,V=null,$e=0,et=0,tt=new Map;function U(){let e=u(p.getState()),t=r.getState().overrides,n=e?.conditions??v,i=e?.beds??[],a=e?.structures??[],o=Number.isFinite(n.ageYears)?n.ageYears:v.ageYears,s=[i,a,n.currentDay,o,t,n.regionId,n.elevation,n.warming];if(V&&V.key.every((e,t)=>e===s[t]))return V;let c=ne(i,a,n.currentDay,{...n,ageYears:o},t),l=new Set;for(let e of a){l.add(e.id);let t=f[e.kind];if(!t||t.castsShade||t.layer!==`raised`||!(e.heightM>.3)||e.kind===`greenhouse`||e.kind===`gate`)continue;let n=S(e,16);if(n.length<3)continue;let r=e.kind===`pergola`||e.kind===`arch`||e.kind===`playset`;c.push({kind:`poly`,id:e.id,pts:n,baseM:r?e.heightM*.8:Math.max(0,e.heightM-.25),topM:e.heightM,opacity:r?.35:.6})}return V={key:s,list:c,built:l},V}function W(){let e=u(p.getState()),t=[],n=[],r=M;if(r)for(let e of[r.stand,r.quads]){let n=e.data;for(let r=0;r<e.n;r++){let e=r*12,i=n[e+7];if(i>=2)continue;let a=n[e+4],o=n[e+5];if(a>.03)if(i===1)t.push({x:n[e],z:n[e+2],r:a*.55,k:.18});else{let r=o>3&&a>1.5;t.push({x:n[e],z:n[e+2],r:Math.min(a*(r?.62:.7),7),k:r?.32:Math.min(.42,.15+o*.12)}),t.push({x:n[e],z:n[e+2],r:Math.min(r?.55:a*.32,1.2),k:r?.4:.35})}}}if(r)for(let e of r.woodyFeet){let n=e.h>3&&e.w>1.5;t.push({x:e.x,z:e.z,r:Math.min(e.w*(n?.62:.7),7),k:n?.32:Math.min(.42,.15+e.h*.12)}),t.push({x:e.x,z:e.z,r:Math.min(n?.55:e.w*.32,1.2),k:n?.4:.35})}for(let t of e?.beds??[]){if(t.lawn)continue;let e=ce(t.shape,28);n.push({pts:e,w:.16,k:.42}),n.push({pts:e,w:.55,k:.1})}for(let t of e?.structures??[]){let e=f[t.kind];if(!e)continue;let r=S(t,20);if(!(r.length<2))if(t.kind===`pond`||t.kind===`pool`)n.push({pts:r,w:.5,k:.5});else if(e.layer===`raised`&&t.heightM>.3){let t=e.castsShade;n.push({pts:r,w:t?.7:.4,k:t?.5:.32,fill:t?.6:.25})}else t.kind===`raised_bed`||t.kind===`sandbox`||t.kind===`deck`?n.push({pts:r,w:.35,k:.35}):n.push({pts:r,w:.12,k:.16})}return{discs:t,edges:n}}function rt(t){if(G)return;let n=s?12:6,r=s?1024:512,i=mr(N,t?n/2:n,t?r/2:r),a=U(),o=Me,c=t?ae.quick:ae.full,l=c.bake({rect:i,toSun:o.toSun,shadowFade:Xe?o.shadowFade:0,casters:a.list,built:a.built,ao:W(),aoKey:`${Qe}|${i.px}x${i.pz}|${i.x0},${i.z0}`});if(D=c.lastMs,!l){e.uLightmapOn.value=0;return}let u=tt.get(l);if(!u){u=new xe(l),u.colorSpace=``,u.flipY=!1,u.magFilter=Ue,u.minFilter=Ue,u.generateMipmaps=!1,u.wrapS=u.wrapT=ge;for(let[e,t]of tt)tt.size>=2&&(t.dispose(),tt.delete(e));tt.set(l,u)}u.needsUpdate=!0,e.uLightmap.value=u,e.uLightmapRect.value.set(i.x0,i.z0,1/i.w,1/i.d),e.uLightmapOn.value=1,x&&(m.shadowMap.needsUpdate=!0),Z()}function it(){let e=performance.now();window.clearTimeout($e),e-et<400?(et=e,rt(!0),$e=window.setTimeout(()=>rt(!1),260)):(et=e,rt(!1))}let K=new H;function q(){K.subVectors(T.position,R.target);let e=K.length()||1,t=Math.asin(Math.min(1,Math.max(-1,K.y/e)))*180/Math.PI,n=O.uCapFade.value;n[0]=yn(t,_n[0],_n[1]),n[1]=yn(t,vn[0],vn[1]),j.frame(t,e)}return{syncStatic:je,writeScene(e){Ge(e),k.ensure(e.sprites),Je(ve,ye)},gardenChanged(){Qe++,x&&(m.shadowMap.needsUpdate=!0)},gardenSettled:it,boundsChanged(t,n){let r=on(t),i=w.fog;e.uFogNear.value=i.near,e.uFogFar.value=i.far,C.scale.set(n,1,n),C.position.set(r.x,0,r.z),h.uGarden.value.set(t.minX,t.minZ,t.maxX,t.maxZ)},applyLight(r){let o=u(p.getState())?.conditions??v;t.color.set(r.hemiSky),t.groundColor.set(r.hemiGround),t.intensity=r.hemiIntensity,n.intensity=.06+.09*r.lightLevel,i.color.set(r.sunColor),i.intensity=r.sunIntensity,w.fog.color.set(r.skyHorizon);let c=.012+.02*r.lightLevel;e.uSunDir.value.set(r.toSun[0],r.toSun[1],r.toSun[2]),e.uSunColor.value.set(r.sunColor).multiplyScalar(r.sunIntensity*Tr),e.uSkyColor.value.set(r.hemiSky).multiplyScalar(r.hemiIntensity*Er).addScalar(c),e.uGroundColor.value.set(r.hemiGround).multiplyScalar(r.hemiIntensity*Er).addScalar(c),e.uFogColor.value.setHex(parseInt(r.skyHorizon.slice(1),16),ze),e.uWind.value=s?.5:.12,h.uLawnBase.value.set(te(o.currentDay)),a.uTop.value.set(r.skyTop),a.uMid.value.set(r.skyMid),a.uHorizon.value.set(r.skyHorizon),a.uSunVis.value=r.fixed?0:Math.min(1,Math.max(0,(r.elevationDeg+1.5)/4)),a.uNight.value=r.fixed?0:1-Math.min(1,Math.max(0,(r.elevationDeg+7)/8)),ie.uSkyTop.value.set(r.skyTop),ie.uSkyHorizon.value.set(r.skyHorizon),it();let l=on(N),d=Math.hypot(sn(N),N.maxH??0)+2,f=d+20,m=r.toSun;if(i.position.set(l.x+m[0]*f,m[1]*f,l.z+m[2]*f),i.target.position.set(l.x,0,l.z),i.target.updateMatrixWorld(),x){let e=i.shadow.camera;e.left=-d,e.right=d,e.top=d,e.bottom=-d,e.near=Math.max(.5,f-d-5),e.far=f+d+5,e.updateProjectionMatrix()}},setShowShadows(e){e!==Xe&&(Xe=e,rt(!1))},render(t){let n=w.fog;e.uFogNear.value=n.near,e.uFogFar.value=n.far,q();let r=k.flush();return r!==`none`&&((r===`texture`||k.texture!==ue||O.uAtlasSize.value!==k.size)&&fe(),M&&We(M)),d&&d.position.copy(T.position),e.uTime.value+=t.dt,r!==`none`&&x&&(m.shadowMap.needsUpdate=!0),m.render(w,T),{more:!1,ready:Re>0}},setSize(){},restore(){k.restore(),y.needsUpdate=!0,a.uPano.value.needsUpdate=!0;for(let e of tt.values())e.needsUpdate=!0},stats:()=>({billboardInstances:Re,cardInstances:he.geo.instanceCount+A.geo.instanceCount,atlasSize:k.size,atlasCells:k.cellCount,uploadMs:+k.uploadMs.toFixed(2),shadowMap:x?c.shadowMap:0,structureTriangles:I,lightmap:e.uLightmapOn.value&&e.uLightmap.value?`${e.uLightmap.value.image.width}x${e.uLightmap.value.image.height}`:`0x0`,lightmapMs:+D.toFixed(2)}),lightmapCanvas:()=>e.uLightmap.value?.image,dispose(){Ke?.(),window.clearTimeout($e),ae.full.dispose(),ae.quick.dispose();for(let e of tt.values())e.dispose();tt.clear(),e.uLightmap.value=null,k.dispose(),P.dispose(),he.geo.dispose(),A.geo.dispose(),j.dispose();for(let e of Te)e.geometry.dispose();Te=[],l?.dispose(),b.dispose(),y.dispose(),a.uPano.value?.dispose(),i.shadow.map?.dispose()}}}let me=()=>new Promise(e=>requestAnimationFrame(()=>window.setTimeout(e,0)));async function A(e){n.onStatus?.(`loading`);let t=null;try{let r=await ae(()=>import(`./realLook-BPa6i5FO.js`),__vite__mapDeps([0,1,2,3,4]),import.meta.url);if(G||(await me(),G)||(t=r.createRealLook({renderer:m,scene:w,camera:T,invalidate:Z},{cfg:e,t0:i,chunkMs:performance.now()-i}),D=ue=t,await me(),G))return;let a=u(p.getState());if(t.setSize(K,q),t.boundsChanged(N,ke),t.syncStatic(a?.structures??[],a?.beds),M&&t.writeScene(M,a),t.applyLight(Me),t.setShowShadows(le.getState().showShadows),await t.prewarm(),G)return;k=!0,n.onStatus?.(`ready`),Z()}catch(e){if(console.error(`[3D view] the realistic picture could not start`,e),G)return;if(t)try{t.dispose()}catch{}D=Fr,ue=null,n.onFallback?.(`failed`)}}let _e=null,j=null,M=null,ve=-1,ye=-1,N=an(void 0),be=null,P=n.pose??null;function Ce(t=!1){let n=u(p.getState()),i=r.getState().overrides,a=n?.conditions??v,c=`${a.regionId}|${a.elevation}|${a.warming}`,l=n?.beds,f=Number.isFinite(a.ageYears)?a.ageYears:v.ageYears,m=D.syncStatic(n?.structures??[],l),h=t||!_e||!j||j.beds!==l||j.overrides!==i||j.region!==c;h&&(_e=Ve(n,i,{getPlant:e,regionMap:d,regionId:a.regionId,elevation:a.elevation,warming:a.warming}),j={beds:l,overrides:i,region:c});let g=!1;if(h||a.currentDay!==ve||f!==ye){ve=a.currentDay,ye=f;let e=L(_e,a.currentDay,{ageYears:f,nicer:s||o,reuse:M});M=e,D.writeScene(e,n),g=!0}let _=h||m||g;_&&(I(),D.gardenChanged());let y=n?.id??null;y!==be&&(be=y,P?.fit?V(P.fit):P?(Je(),Xe(),z(P)):V(`reset`),P=null);let b=Le;Re(),_&&Le===b&&D.gardenSettled(),Z()}function F(){D.setShowShadows(le.getState().showShadows),Z()}let Te=``,ke=800;function I(){N=nn(an(u(p.getState())),M?.extent??null);let e=`${N.minX}|${N.maxX}|${N.minZ}|${N.maxZ}|${N.maxH}`;e!==Te&&(Te=e,je(),Le=``)}function je(){let e=sn(N),t=w.fog;t.near=Math.max(28,e*2.2),t.far=Math.max(150,e*9);let n=Math.max(800,((e+(N.maxH??0))*6+e*8)*3);ke=n,D.boundsChanged(N,n),T.far=Math.max(900,n*.75),T.updateProjectionMatrix();let r=N.maxH??0;R.maxDistance=Math.max(30,(e+r)*6),R.minDistance=e>25?2:1.2}let Me=On(),Le=``;function Re(){let e=u(p.getState()),n=e?.conditions??v,r=se.getState(),i=d.get(n.regionId)?.lat??47,a=e?.northDeg??0,o=`${n.currentDay}|${r.hour}|${r.sunShadows}|${i}|${a}`;if(o===Le)return;Le=o,Me=Fn({day:n.currentDay,clockHour:r.hour,latDeg:i,northDeg:a,sunShadows:r.sunShadows});let s=Me;D.applyLight(s),t.style.setProperty(`--g3d-sky-top`,s.skyTop),t.style.setProperty(`--g3d-sky-mid`,s.skyMid),t.style.setProperty(`--g3d-sky-horizon`,s.skyHorizon),Z()}let R=new ot(T,C);R.enableDamping=!0,R.dampingFactor=.12,R.maxPolarAngle=Math.PI/2-.035,R.minDistance=1.2,R.maxDistance=120,R.screenSpacePanning=!1,R.zoomToCursor=!0;function z(e){T.position.set(...e.position),R.target.set(...e.target),R.update(),Z()}let B={top:0,right:0,bottom:0,left:0},We=null,Ge=!1;R.addEventListener(`start`,()=>{Ge=!0});function Je(){let e=oe(t),n=e&&K>0&&q>0?ie(e,K,q):{top:0,right:0,bottom:0,left:0},r=n.top===B.top&&n.right===B.right&&n.bottom===B.bottom&&n.left===B.left;return B=n,!r}function Xe(){if(K===0||q===0)return;let e=B.left+(K-B.left-B.right)/2,t=B.top+(q-B.top-B.bottom)/2,n=K/2-e,r=q/2-t;Math.abs(n)<.5&&Math.abs(r)<.5?T.clearViewOffset():T.setViewOffset(K,q,n,r,K,q);let i=Math.max(1,K-B.left-B.right),a=Math.max(1,q-B.top-B.bottom),o=2*Math.atan(Math.tan(19*Math.PI/180)/(i/a))*180/Math.PI;T.fov=Math.min(64,Math.max(wr,o)),T.updateProjectionMatrix()}function Qe(){let e=u(p.getState()),t=[],n=[],r=null,i=0;for(let n of e?.beds??[])n.lawn||t.push(ce(n.shape,24));for(let n of e?.structures??[]){let e=f[n.kind],a=n.kind===`terrace`||n.kind===`deck`||n.kind===`gravel`||n.kind===`path`,o=S(n,16);if(o.length>=2&&!a&&t.push(o),e?.category===`building`&&o.length>=3){let e=0,t=0,a=0;for(let e of o)t+=e.xM,a+=e.yM;for(let t=0,n=o.length-1;t<o.length;n=t++)e+=(o[n].xM-o[t].xM)*(o[n].yM+o[t].yM);e=Math.abs(e/2)*(n.kind===`house`?4:1),e>i&&(i=e,r={x:t/o.length,z:a/o.length})}}let a=M;if(a)for(let e of[a.stand,a.quads]){let t=e.data;for(let r=0;r<e.n;r++){let e=r*12;if(t[e+7]>=2||t[e+5]<.25)continue;let i=t[e+5]>3.5;n.push({x:t[e],z:t[e+2],r:i?.6:Math.min(t[e+4]*.45,2)})}}return{polys:t,discs:n,focus:r}}function V(e){I(),Je(),Xe();let t=ln(T.fov,K||1,q||1,B),n;n=e===`eye`?mn(N,Qe(),Math.max(8,5.5/t.tanH)):e===`bird`?un(N,t,.15,0,1.04):un(N,t,t.tanH<t.tanV*.8?48:57,.35,1.1),We=e,Ge=!1,z(n)}function $e(){Je()&&(Xe(),We&&!Ge&&We!==`eye`?V(We):Z())}function et(){let e=w.fog,t=T.position.distanceTo(R.target),n=sn(N);e.near=t+Math.max(12,n*.9),e.far=t+Math.max(120,n*7)}function tt(){let e=T.position,t=.4,n=e.x<N.minX-t||e.x>N.maxX+t||e.z<N.minZ-t||e.z>N.maxZ+t?2.6:.7;e.y<n&&(e.y=n)}function U(){let e=R.target;e.x=Math.min(N.maxX+4,Math.max(N.minX-4,e.x)),e.z=Math.min(N.maxZ+4,Math.max(N.minZ-4,e.z)),e.y=Math.min(Math.max(6,(N.maxH??0)*.6),Math.max(0,e.y))}let W=0,rt=0,it=!1,G=!1,K=0,q=0,J=-1,Y=0,X=!1,at=0,st=0,ct=0,lt=!1,ut=0,dt=new Float32Array(Or),ft=0;function pt(e){e!==at&&(at=e,m.setPixelRatio(b*Dr[e]),K>0&&q>0&&(m.setSize(K,q,!1),D.setSize(K,q)))}function mt(e,t){return Array.from(e.subarray(0,t)).sort((e,t)=>e-t)[t>>1]}function ht(e){if(lt){lt=!1,ct=0;return}if(!(ct>0&&e-ct<60))ft=0,pt(st);else if(dt[ft++]=e-ct,ft===Or){let e=mt(dt,ft);ft=0,e>kr&&st<Dr.length-1?pt(++st):e<Ar&&st>0&&pt(--st)}ct=e,window.clearTimeout(ut),at>0&&(ut=window.setTimeout(()=>{G||W||(pt(0),lt=!0,Z())},300))}function Z(){W||G||it||(W=requestAnimationFrame(gt))}function gt(e){if(W=0,G||it||K===0||q===0||!k)return;ht(e),U();let t=R.update()||X;X=!1,tt(),et();let n=Y>0&&e-Y<100?(e-Y)/1e3:1/60;Y=e;let r=D.render({now:e,dt:n,moving:t});rt++,J<0&&r.ready&&(J=performance.now()-i),l&&l(Ot()),r.more&&Z()}R.addEventListener(`change`,Z);let _t=new ResizeObserver(()=>{let e=Math.floor(t.clientWidth),n=Math.floor(t.clientHeight);e===K&&n===q||(K=e,q=n,!(e===0||n===0)&&(m.setSize(e,n,!1),D.setSize(e,n),T.aspect=e/n,B={top:-1,right:0,bottom:0,left:0},$e(),Z()))});_t.observe(t),K=Math.floor(t.clientWidth),q=Math.floor(t.clientHeight),K>0&&q>0&&(m.setSize(K,q,!1),D.setSize(K,q),T.aspect=K/q,T.updateProjectionMatrix());let vt=t.parentElement;for(;vt&&!vt.style.getPropertyValue(`--plan-inset-bottom`);)vt=vt.parentElement;vt??=t.closest(`.editor`);let yt=0,bt=vt&&typeof MutationObserver<`u`?new MutationObserver(()=>{window.clearTimeout(yt),yt=window.setTimeout(()=>!G&&$e(),140)}):null;bt&&vt&&bt.observe(vt,{attributes:!0,attributeFilter:[`style`,`class`]});function xt(e){e.preventDefault(),it=!0,W&&cancelAnimationFrame(W),W=0}function St(){it=!1,D.restore(),Z()}C.addEventListener(`webglcontextlost`,xt),C.addEventListener(`webglcontextrestored`,St);let Ct=[p.subscribe((e,t)=>{(u(e)!==u(t)||e.activeProjectId!==t.activeProjectId)&&Ce()}),r.subscribe((e,t)=>{e.overrides!==t.overrides&&Ce()}),le.subscribe(F),se.subscribe((e,t)=>{(e.hour!==t.hour||e.sunShadows!==t.sunShadows)&&Re()})];Ce(!0),F(),o&&(y?A(y):queueMicrotask(()=>!G&&n.onFallback?.(`unsupported`)));let wt={stats:Ot,getPose:()=>At(),setCamera:e=>V(e),insets:()=>({...B,width:K,height:q}),lightmap:()=>O?.lightmapCanvas(),hour:e=>se.getState().setSun({hour:e}),tune:e=>ue?.tune(e),pose(e,t){T.position.set(...e),R.target.set(...t),R.update(),Ge=!0,X=!0,Z()}};window.__garden3d=wt;function Ot(){let e=m.info,t={drawCalls:e.render.calls,triangles:e.render.triangles,geometries:e.memory.geometries,textures:e.memory.textures,framesRendered:rt,billboardInstances:0,meshInstances:0,cardInstances:0,atlasSize:0,atlasCells:0,uploadMs:0,firstFrameMs:J<0?-1:Math.round(J),quality:a,shadowMap:0,pixelRatio:m.getPixelRatio(),resolutionScale:Dr[at],structureTriangles:0,lightmap:`0x0`,lightmapMs:0};return O?{...t,...O.stats()}:ue?{...t,...ue.stats()}:t}function At(){let e={position:T.position.toArray(),target:R.target.toArray()};return We&&!Ge&&(e.fit=We),e}function Q(){if(G)return;G=!0;let e=window;e.__garden3d===wt&&delete e.__garden3d,W&&cancelAnimationFrame(W),W=0,window.clearTimeout(ut);for(let e of Ct)e();_t.disconnect(),bt?.disconnect(),window.clearTimeout(yt),R.removeEventListener(`change`,Z),R.dispose(),C.removeEventListener(`webglcontextlost`,xt),C.removeEventListener(`webglcontextrestored`,St),D.dispose();for(let e of re)e.dispose();w.clear(),m.dispose(),m.forceContextLoss(),C.remove();for(let e of[`--g3d-sky-top`,`--g3d-sky-mid`,`--g3d-sky-horizon`])t.style.removeProperty(e)}return{setCamera:V,getPose:At,device:()=>_,stats:Ot,dispose:Q}}var $=E(),Lr=!1,Rr=!1;function zr(){Rr||Lr||(Rr=!0,ae(()=>import(`./realLook-BPa6i5FO.js`),__vite__mapDeps([0,1,2,3,4]),import.meta.url).catch(()=>{Rr=!1}))}function Br(){let{t:e}=_(),t=D(),n=le(e=>e.quality3d),r=le(e=>e.setView),[i,a]=(0,U.useState)(Lr),o=n===`real`&&i?`high`:n,[s,c]=(0,U.useState)(!1),l=(0,U.useRef)(null);(0,U.useRef)(null);let u=(0,U.useRef)(null),d=(0,U.useRef)(null),[f,p]=(0,U.useState)(null),[g,v]=(0,U.useState)(null),[y,b]=(0,U.useState)(!1);if((0,U.useEffect)(()=>{let e=l.current;if(!e)return;let t;try{t=Ir(e,{quality:o,pose:d.current,onFrame:void 0,onStatus:e=>queueMicrotask(()=>c(e===`loading`)),onFallback:e=>{console.warn(`[3D view] realistic picture unavailable here:`,e),Lr=!0,queueMicrotask(()=>{c(!1),a(!0)})}})}catch(e){console.error(`[3D view] could not start:`,e);let t=h.getState().lang,n=Error(m(t,`view3d.noWebgl`));n.cause=e,queueMicrotask(()=>p(n));return}u.current=t;let n=t.device();return queueMicrotask(()=>v(e=>e&&e.weak===n.weak&&e.renderer===n.renderer?e:n)),()=>{d.current=t.getPose(),t.dispose(),u.current=null,c(!1)}},[o]),f)throw f;let x=e=>u.current?.setCamera(e),S=e=>{e!==n&&r({quality3d:e})};return(0,$.jsxs)(`div`,{className:`g3d`,role:`region`,"aria-label":e(`view3d.aria`),children:[(0,$.jsx)(`div`,{ref:l,className:`g3d-host`}),(0,$.jsxs)(`div`,{className:`g3d-side`+(y?` is-open`:``),children:[(0,$.jsxs)(`button`,{type:`button`,className:`g3d-btn g3d-toggle`,"aria-expanded":y,"aria-controls":`g3d-panel`,onClick:()=>b(e=>!e),children:[(0,$.jsx)(Vr,{d:`M3 12s3.5-6 9-6 9 6 9 6-3.5 6-9 6-9-6-9-6Z M12 9.5a2.5 2.5 0 1 0 0 5a2.5 2.5 0 1 0 0-5Z`}),e(`view3d.view`)]}),(0,$.jsxs)(`div`,{id:`g3d-panel`,className:`g3d-panel`,children:[(0,$.jsxs)(`div`,{className:`g3d-toolbar`,role:`toolbar`,"aria-label":e(`view3d.camera`),children:[(0,$.jsxs)(`button`,{type:`button`,className:`g3d-btn`,title:e(`view3d.birdsEyeTitle`),"aria-label":e(`view3d.birdsEye`),onClick:()=>x(`bird`),children:[(0,$.jsx)(Vr,{d:`M12 3v7 M8.5 6.5 12 10l3.5-3.5 M4 14h16l-3 6H7z`}),e(`view3d.birdsEyeShort`)]}),(0,$.jsxs)(`button`,{type:`button`,className:`g3d-btn`,title:e(`view3d.gardenLevelTitle`),"aria-label":e(`view3d.gardenLevel`),onClick:()=>x(`eye`),children:[(0,$.jsx)(Vr,{d:`M12 4a2 2 0 1 0 0 4a2 2 0 1 0 0-4Z M12 9v6 M8 11.5h8 M10 21l2-6 2 6`}),e(`view3d.gardenLevelShort`)]}),(0,$.jsxs)(`button`,{type:`button`,className:`g3d-btn`,title:e(`view3d.resetTitle`),"aria-label":e(`view3d.reset`),onClick:()=>x(`reset`),children:[(0,$.jsx)(Vr,{d:`M4 12a8 8 0 1 0 2.4-5.7 M4 4v4h4`}),e(`view3d.resetShort`)]})]}),(0,$.jsxs)(`div`,{className:`g3d-quality`,role:`group`,"aria-label":e(`view3d.quality`),children:[(0,$.jsx)(`span`,{className:`g3d-quality-label`,"aria-hidden":`true`,children:e(`view3d.qualityShort`)}),(0,$.jsxs)(`div`,{className:`g3d-seg`,children:[(0,$.jsx)(`button`,{type:`button`,className:`g3d-seg-btn`,"aria-pressed":n===`standard`,title:e(`view3d.qualityStandardTitle`),onClick:()=>S(`standard`),children:e(`view3d.qualityStandard`)}),(0,$.jsxs)(`button`,{type:`button`,className:`g3d-seg-btn`,"aria-pressed":n===`high`,"aria-describedby":`g3d-quality-note`,title:e(`view3d.qualityNote`)+(g?.weak?` `+e(`view3d.qualityWeak`):``),onClick:()=>S(`high`),children:[e(`view3d.qualityHigh`),g?.weak&&(0,$.jsx)(`span`,{className:`g3d-warn`,"aria-hidden":`true`,children:`!`})]}),(0,$.jsx)(`button`,{type:`button`,className:`g3d-seg-btn`,"aria-pressed":n===`real`,disabled:g?.realTier===null||i,title:e(`view3d.qualityRealTitle`)+(g?.realTier===`light`?` `+e(`view3d.qualityRealLight`):``)+(g?.realTier===null||i?` `+e(`view3d.qualityRealNo`):``),onClick:()=>S(`real`),onPointerEnter:zr,onFocus:zr,children:e(`view3d.qualityReal`)})]}),(0,$.jsxs)(`span`,{id:`g3d-quality-note`,className:`g3d-sr`,children:[e(`view3d.qualityNote`),` `,g?.weak?e(`view3d.qualityWeak`):``]})]})]})]}),(s||n===`real`&&i)&&(0,$.jsxs)(`div`,{className:`g3d-status`,role:`status`,children:[s&&(0,$.jsx)(`span`,{className:`g3d-spin`,"aria-hidden":`true`}),e(s?`view3d.realLoading`:`view3d.realFallback`)]}),(0,$.jsx)(`div`,{className:`g3d-hint`,children:e(t?`view3d.hintTouch`:`view3d.hint`)}),!1]})}function Vr({d:e}){return(0,$.jsx)(`svg`,{className:`g3d-ico`,viewBox:`0 0 24 24`,width:`20`,height:`20`,"aria-hidden":`true`,focusable:`false`,children:(0,$.jsx)(`path`,{d:e,fill:`none`,stroke:`currentColor`,strokeWidth:`1.8`,strokeLinecap:`round`,strokeLinejoin:`round`})})}export{Br as default};