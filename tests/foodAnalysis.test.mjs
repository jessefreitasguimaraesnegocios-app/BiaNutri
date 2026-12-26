import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import ts from 'typescript';

const code = ts.transpileModule(readFileSync('supabase/functions/gemini/index.ts','utf8'),
  { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } }).outputText;
const meal = {mealDescriptionEn:'Rice',mealDescriptionPt:'Arroz',foods:[{
  foodNameEn:'Rice',foodNamePt:'Arroz',descriptionEn:'100g',descriptionPt:'100g',
  calories:130,protein:2,carbs:28,fat:0.3,fiber:1,sugar:0
}]};
async function simulate(sequence, groq = false) {
  const urls = [];
  let handler;
  runInNewContext(code, {
    exports:{}, Response, AbortController, setTimeout, clearTimeout,
    require:()=>({serve:fn=>handler=fn,corsHeaders:{}}),
    Deno:{env:{get:key=>key==='GEMINI_API_KEY'?'x'.repeat(25):groq?'groq-test':undefined}},
    fetch:async (url, options)=>{
      urls.push(url);
      const item=sequence.shift();
      if(typeof item==='number')return Response.json({}, {status:item});
      if(item==='offline')throw new Error();
      if(item==='blocked')return Response.json({promptFeedback:{blockReason:'SAFETY'}});
      if(url.includes('groq.com')){
        assert.equal(options.headers.Authorization,'Bearer groq-test');
        assert.equal(options.headers['x-goog-api-key'],undefined);
        return Response.json({choices:[{finish_reason:'stop',message:{content:JSON.stringify(item)}}]});
      }
      return Response.json({candidates:[{finishReason:'STOP',content:{parts:[{text:JSON.stringify(item)}]}}]});
    }
  });
  const res=await handler({method:'POST',json:async()=>({base64Image:'test',lang:'pt'})});
  return {urls,status:res.status,data:await res.json()};
}
test('photo model recovers from quota and malformed output',async()=>{
  const {urls,data}=await simulate([429,{},meal]);
  assert.match(urls[0],/3.5-flash-lite/);
  assert.match(urls[1],/3.1-flash-lite/);
  assert.match(urls[2],/3.6-flash/);
  assert.equal(data.totalCalories,130);
  assert.equal(data.foods[0].foodName,'Arroz');
  assert.equal(data.mealDescriptionEn,'Rice');
});
test('invalid credentials and safety blocks stop retries',async()=>{
  for(const value of [403,'blocked'])assert.equal((await simulate([value],true)).urls.length,1);
});
test('external backup requires explicit secret',async()=>{
  const fail=['offline',503,504];
  assert.equal((await simulate([...fail])).status,503);
  const result=await simulate([...fail,meal],true);
  assert.equal(result.data.model,'qwen/qwen3.8-27b');
  assert.equal(result.data.totalCarbs,28);
});
