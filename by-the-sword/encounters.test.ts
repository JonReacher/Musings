import assert from 'node:assert/strict'
import { jobs, presets, simulate, forgeResult, describe } from './encounters/commissions'
import { shot, timeMarks } from './encounters/poses'
import { duration } from './encounters/player'

const quick = [.14, -.19, .11, -.21, .105]
const results = new Set<string>()
const tactics = new Set<string>()
const speakers = new Set<string>()
let cases = 0
for (const [id, job] of jobs.entries()) {
  for (const [intent, plan] of presets[job.mace].entries()) {
    for (const flags of [quick, [0,0,0,0,0], [.62,.71,.43,.55,.78], [-1,1,-1,1,-1]]) {
      const made = forgeResult(job,plan,flags)
      const film = simulate(id,plan,made)
      const v = describe(id,intent,film)
      assert.equal(film.men[0].p, made.p)
      assert.equal(v.stats.length,3)
      assert.equal(v.speaker, job.set && !film.win ? job.witness : job.name)
      assert.equal(v.report.includes('fine work'), film.reward>0)
      assert.equal(v.report.includes('to your forge'), film.referral)
      if (film.referral) assert(v.report.includes(jobs[job.next].name))
      if (!id && intent===job.request && flags===quick) {
        assert.deepEqual(made.p,[67,1.37,34,.228])
        assert.equal(film.reward,7)
        assert.equal(film.referral,true)
      }
      results.add(film.referral?'referral':film.reward?'standing':'none')
      speakers.add(v.dead?'witness':'customer')
      tactics.add(film.tech)
      for(const t of [0,...timeMarks,duration]){
        const f = shot(film,t)
        assert(f.items.every(item=>item.m.every(Number.isFinite)))
        if(t===duration){
          const loser = film.win?1:0
          assert.equal(f.heads[loser][2]<.5,Boolean(job.set))
        }
      }
      cases++
    }
  }
}
assert.equal(tactics.size,4)
assert.equal(speakers.size,2)
assert.equal(results.size,3)
console.log(cases,'commission cases passed across all tactics, speakers and reward types')
