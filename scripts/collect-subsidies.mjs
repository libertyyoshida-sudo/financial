import { writeFile } from 'node:fs/promises';

const endpoint = 'https://api.jgrants-portal.go.jp/exp/v1/public/subsidies';
const industries = ["農業、林業","漁業","鉱業、採石業、砂利採取業","建設業","製造業","電気・ガス・熱供給・水道業","情報通信業","運輸業、郵便業","卸売業、小売業","金融業、保険業","不動産業、物品賃貸業","学術研究、専門・技術サービス業","宿泊業、飲食サービス業","生活関連サービス業、娯楽業","教育、学習支援業","医療、福祉","複合サービス事業","サービス業（他に分類されないもの）","公務（他に分類されるものを除く）","分類不能の産業"];
const searches = [
  ...['補助金','補助事業','創業','省エネ','観光','農業'].map(keyword=>({keyword})),
  ...industries.map(industry=>({keyword:'補助金',industry}))
];
const byId = new Map();
let failures = 0;
let index = 0;
const isSubsidy = title => /補助/.test(title) &&
  !/助成金|奨励金|実績報告|状況報告|完了後|交付決定後|変更承認|融資あっせん/.test(title);

async function collect(){
  while(index < searches.length){
    const query = searches[index++];
    const params = new URLSearchParams({acceptance:'1',sort:'created_date',order:'DESC',...query});
    try{
      const response = await fetch(endpoint+'?'+params,{signal:AbortSignal.timeout(15000)});
      if(!response.ok) throw new Error('HTTP '+response.status);
      const {result} = await response.json();
      if(!Array.isArray(result)) throw new Error('Invalid response');
      for(const entry of result){
        if(!/^[A-Za-z0-9]{10,18}$/.test(entry.id) || typeof entry.title!=='string' || !isSubsidy(entry.title)) continue;
        const row = byId.get(entry.id) ?? {
          id:entry.id,title:entry.title,area:entry.target_area_search ?? '',
          institution:entry.institution_name ?? '', employees:entry.target_number_of_employees ?? '',
          limit:entry.subsidy_max_limit ?? null,start:entry.acceptance_start_datetime ?? '',
          end:entry.acceptance_end_datetime ?? '',industries:[]
        };
        if(query.industry && !row.industries.includes(query.industry)) row.industries.push(query.industry);
        byId.set(row.id,row);
      }
    }catch(error){
      failures++;
      console.warn('Jグランツの取得失敗:',query.industry ?? query.keyword,error.message);
    }
  }
}
await Promise.all(Array.from({length:3},collect));
const rows = [...byId.values()].sort((a,b)=>a.id.localeCompare(b.id));
await writeFile(process.argv[2],JSON.stringify({updatedAt:new Date().toISOString(),failures,queries:searches.length,rows}));
console.log('Jグランツ:', rows.length,'件、取得失敗',failures,'件');
