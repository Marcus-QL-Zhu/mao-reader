import type {Line,Setup} from '../period/format'

// Printed leaves have no tasks. A source of -1 points to the related work.
// Older reading journals may still contain choices from the retired exercises.
export type Comparison={
 title:Line
 form:'days'|'voices'|'ledger'
 model?:boolean
 lines:[number,Line,Line][]
 archived?:Record<string,number>
 sources:[number,string][]
 related?:[string,number,string]
 references?:Setup['references']
 externals?:Setup['externals']
}
