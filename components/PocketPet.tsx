import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import type { Group } from 'three';
import type { Variant } from '../utils/petRegistry';

const ink = '#252035', cream = '#fff6ed', pink = '#ff839f', green = '#74bf54';
const sides = [-1, 1];
const pandas: Variant[] = ['bamboo','sprout','baby','wave','forest','paw','heart','hug','scarf','detective'];

function Oval({ color, at, size, tilt = 0 }: {
  color: string; at: [number, number, number]; size: [number, number, number]; tilt?: number;
}) {
  return <mesh position={at} scale={size} rotation-z={tilt}>
    <sphereGeometry args={[1, 24, 16]} />
    <meshStandardMaterial color={color} roughness={0.58} />
  </mesh>;
}

export default function PocketPet({ variant: v, animation }: { variant: Variant; animation: string }) {
  const body = useRef<Group>(null), head = useRef<Group>(null), eyes = useRef<Group>(null);
  const panda = pandas.includes(v), fox = v === 'fox', bird = v === 'raven', skull = v === 'skeleton';
  const human = !panda && !fox && !bird && !skull;
  const hair = v === 'cat' || v === 'copper' ? '#cd542e' : v === 'glasses' ? '#804027' : ink;
  const face = human ? '#ffcca9' : bird ? '#353454' : cream;
  const coat = ({ hero:'#3679c1', boxer:'#db374d', glasses:'#ffd794', copper:'#70bfcc',
    cat:'#79559e', forest:'#438774', fox:'#da5826', heart:'#ed5480', baby:'#eb90ad',
    scarf:'#bb4567', skeleton:'#f2ae23', ranger:'#3a385d' } as Partial<Record<Variant,string>>)[v] ?? ink;
  const waving = ['wave','forest','paw','hero','ranger'].includes(v);
  const holding = ['bamboo','sprout','heart','hug','boxer','skeleton'].includes(v);
  const hood = ['hood','ranger','raven'].includes(v);
  const glasses = v === 'glasses' || v === 'detective';
  useFrame(({clock}) => {
    const t = clock.elapsedTime, happy = animation === 'Happy';
    if (!body.current || !head.current || !eyes.current) return;
    body.current.position.y = -.05 + (happy ? .115*Math.abs(Math.sin(t*6)) : .022*Math.sin(t*2));
    head.current.rotation.y = Math.sin(t*1.35)*.12;
    head.current.rotation.z = animation === 'Thinking' ? .18 : .045*Math.cos(t*1.7);
    head.current.rotation.x = animation === 'Error' ? .18 : 0;
    eyes.current.scale.y = 1 - .93 * Math.max(0, Math.cos(t*1.8))**100;
  });
  return <group ref={body}>
    <Oval color={panda || skull ? cream : coat} at={[0,-.52,0]} size={[.61,.68,.52]}/>
    <Oval color={panda ? ink : coat} at={[0,-.2,0]} size={[.62,.35,.51]}/>
    {sides.map(d => <group key={d}>
      <Oval color={ink} at={[d*.4,-1,.24]} size={[.295,.305,.34]} tilt={d*.32}/>
      <Oval color={panda ? '#876178' : coat} at={[d*.4,-1.02,.546]} size={[.145,.13,.045]}/>
      {panda && [-1,0,1].map(i=><Oval key={i} color="#eb9daa" at={[d*.4+i*.108,-.87+(.04*(1-Math.abs(i))),.536]} size={[.044,.05,.036]}/>)}
      <group position={[d*.49,-.28,.15]} rotation-z={waving && d===1 ? 2.45 : holding ? -.72*d : .35*d}>
        <Oval color={panda ? ink : coat} at={[0,-.22,.12]} size={[.21,.425,.205]}/>
        <Oval color={v==='boxer' ? '#f33349' : human && !hood ? face : ink} at={[0,-.46,holding ? .49 : .21]} size={[.215,.22,.21]}/>
      </group>
    </group>)}
    <group ref={head} position={[0,.43,0]}>
      {(human || hood) && <Oval color={hood ? v==='hood' ? cream : coat : hair} at={[0,.03,-.13]} size={[.99,.86,.76]}/>}
      <Oval color={face} at={[0,0,0]} size={[.91,.775,.738]}/>
      {sides.map(d=><group key={d}>
        {(panda || v==='hood') && <>
          <Oval color={ink} at={[d*.675,.56,-.1]} size={[.29,.3,.235]}/>
          <Oval color={v==='baby'?pink:'#59465b'} at={[d*.697,.58,.078]} size={[.17,.17,.07]}/>
        </>}
        {(fox || v==='cat') && <mesh position={[d*.61,.56,-.05]} rotation-z={-d*.4}>
          <coneGeometry args={[.33,.72,16]}/><meshStandardMaterial color={fox?'#e8732d':hair}/>
        </mesh>}
        {fox && <Oval color="#ed752d" at={[d*.43,.24,.43]} size={[.4,.43,.223]} tilt={d*.5}/>}
        {(panda || skull) && <Oval color={ink} at={[d*.38,.035,.62]} size={[.245,.315,.117]} tilt={d*.51}/>}
        {human && <>
          <Oval color={hair} at={[d*.417,.486,.447]} size={[.49,.213,.22]} tilt={-d*.47}/>
          <Oval color={hair} at={[d*.79,-.13,.18]} size={[.16,v==='boxer'||v==='hero'?.33:.69,.22]} tilt={d*.16}/>
        </>}
        {glasses && <mesh position={[d*.365,.04,.816]}>
          <torusGeometry args={[.295,.033,10,40]}/><meshStandardMaterial color="#673935"/>
        </mesh>}
        {v==='detective' && <Oval color="#b48355" at={[d*.9,0,.02]} size={[.16,.32,.29]}/>}
        {!bird && !skull && <Oval color={pink} at={[d*.562,-.207,.557]} size={[.122,.066,.04]}/>}
      </group>)}
      {glasses && <Oval color="#673935" at={[0,.06,.815]} size={[.09,.025,.022]}/>}
      <group ref={eyes} position={[0,.036,0]}>
        {sides.map(d=><group key={d} position={[d*.35,0,panda||skull?.73:.70]}>
          <Oval color={bird?'#ff8d47':'#20162b'} at={[0,0,0]} size={[.129,.157,.066]}/>
          <Oval color="white" at={[-.041,.061,.061]} size={[.044,.047,.022]}/>
          <Oval color="#ffc5da" at={[.055,-.071,.055]} size={[.019,.019,.012]}/>
        </group>)}
      </group>
      {!human && <Oval color={bird?'#f29938':ink} at={[0,-.106,.749]} size={[.094,.065,bird?.235:.046]}/>}
      <mesh position={[0,-.18,.728]} rotation-z={Math.PI}>
        <torusGeometry args={[.083,.018,8,24,Math.PI]}/><meshStandardMaterial color={ink}/>
      </mesh>
      {v==='baby' && <Oval color={pink} at={[0,.746,.06]} size={[.16,.16,.15]}/>}
    </group>
    {['scarf','forest','ranger','fox','hero'].includes(v) && <>
      <Oval color={coat} at={[0,-.267,.07]} size={[.65,.138,.535]}/>
      <Oval color={coat} at={[.32,-.49,.54]} size={[.115,.287,.067]} tilt={.45}/>
    </>}
    {(v==='bamboo'||v==='sprout') && <group position={[0,-.545,.79]} rotation-z={v==='sprout'?-.45:.68}>
      <Oval color="#609e37" at={[0,0,0]} size={[.04,.56,.043]}/>
      {sides.map(d=><Oval key={d} color={green} at={[d*.134,.29+d*.096,0]} size={[.096,.213,.047]} tilt={-d*.82}/>)}
    </group>}
    {['heart','hug','skeleton'].includes(v) && sides.map(d=><Oval key={d} color={skull?coat:v==='hug'?'#9b83e7':pink} at={[d*.087,-.53,.8]} size={[.145,.215,.118]} tilt={-d*.65}/>)}
    {v==='boxer' && <Oval color="#ef3f49" at={[0,.93,.55]} size={[.74,.08,.12]}/>}
  </group>;
}
