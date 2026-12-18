import { test } from 'node:test';
import assert from 'node:assert/strict';
import { STATIONS, explore, isVaultUnlocked, questXP, sanitizeProgress } from '../src/lib/quest.mjs';
test('vault is locked and no XP granted initially',()=>{assert.deepEqual(explore([], 'resume'),[]);assert.equal(questXP([]),0);assert.equal(isVaultUnlocked([]),false)});
test('station rewards are unique; vault grants last 100 XP',()=>{let v=[];for(const s of STATIONS.filter(s=>s.id!=='resume')) v=explore(v,s.id);assert.equal(questXP(v),600);assert.equal(isVaultUnlocked(v),true);v=explore(v,'resume');assert.equal(questXP(v),700);assert.equal(explore(v,'about'),v)});
test('unknown station and malformed storage cannot grant XP',()=>{assert.deepEqual(explore([],'unknown'),[]);assert.deepEqual(sanitizeProgress(['resume','about','about','other']),['about']);assert.deepEqual(sanitizeProgress({}),[])});
