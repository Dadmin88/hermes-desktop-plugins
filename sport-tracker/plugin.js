import {
  Badge,
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  Input,
  KEYBINDS_AREA,
  PALETTE_AREA,
  PANES_AREA,
  ROUTES_AREA,
  SIDEBAR_NAV_AREA,
  STATUSBAR_AREAS,
  ScrollArea,
  SegmentedControl,
  Skeleton,
  Switch,
  Tip,
  atom,
  cn,
  haptic,
  host,
  icons,
  queryClient,
  relativeTime,
  useQuery,
  useValue
} from '@hermes/plugin-sdk'
import { useEffect, useMemo, useRef, useState } from 'react'
import { jsx, jsxs } from 'react/jsx-runtime'

const ID = 'sport-tracker'
const ROUTE = '/sport-tracker'
const API = 'https://api-web.nhle.com/v1'
const NEWS_API = 'https://forge-dapi.d3.nhle.com/v2/content/en-us/stories'
const NHL_SITE = 'https://www.nhl.com'
const REPO_URL = 'https://github.com/DeployFaith/SportTracker'

const GENERIC_LEAGUES = {"nfl":{"id":"nfl","label":"NFL","sport":"football","league":"nfl","defaultTeam":"2","emoji":"🏈"},"nba":{"id":"nba","label":"NBA","sport":"basketball","league":"nba","defaultTeam":"28","emoji":"🏀"},"mlb":{"id":"mlb","label":"MLB","sport":"baseball","league":"mlb","defaultTeam":"14","emoji":"⚾"},"mls":{"id":"mls","label":"MLS","sport":"soccer","league":"usa.1","defaultTeam":"9720","emoji":"⚽"}}
const NHL_ESPN_LEAGUE = { id: 'nhl', label: 'NHL', sport: 'hockey', league: 'nhl' }
const GENERIC_TEAMS = {"nfl":[{"id":"22","abbr":"ARI","name":"Arizona Cardinals","short":"Cardinals","slug":"arizona-cardinals","location":"Arizona","color":"a40227","logo":"https://a.espncdn.com/i/teamlogos/nfl/500/ari.png"},{"id":"1","abbr":"ATL","name":"Atlanta Falcons","short":"Falcons","slug":"atlanta-falcons","location":"Atlanta","color":"a71930","logo":"https://a.espncdn.com/i/teamlogos/nfl/500/atl.png"},{"id":"33","abbr":"BAL","name":"Baltimore Ravens","short":"Ravens","slug":"baltimore-ravens","location":"Baltimore","color":"29126f","logo":"https://a.espncdn.com/i/teamlogos/nfl/500/bal.png"},{"id":"2","abbr":"BUF","name":"Buffalo Bills","short":"Bills","slug":"buffalo-bills","location":"Buffalo","color":"00338d","logo":"https://a.espncdn.com/i/teamlogos/nfl/500/buf.png"},{"id":"29","abbr":"CAR","name":"Carolina Panthers","short":"Panthers","slug":"carolina-panthers","location":"Carolina","color":"0085ca","logo":"https://a.espncdn.com/i/teamlogos/nfl/500/car.png"},{"id":"3","abbr":"CHI","name":"Chicago Bears","short":"Bears","slug":"chicago-bears","location":"Chicago","color":"0b1c3a","logo":"https://a.espncdn.com/i/teamlogos/nfl/500/chi.png"},{"id":"4","abbr":"CIN","name":"Cincinnati Bengals","short":"Bengals","slug":"cincinnati-bengals","location":"Cincinnati","color":"fb4f14","logo":"https://a.espncdn.com/i/teamlogos/nfl/500/cin.png"},{"id":"5","abbr":"CLE","name":"Cleveland Browns","short":"Browns","slug":"cleveland-browns","location":"Cleveland","color":"472a08","logo":"https://a.espncdn.com/i/teamlogos/nfl/500/cle.png"},{"id":"6","abbr":"DAL","name":"Dallas Cowboys","short":"Cowboys","slug":"dallas-cowboys","location":"Dallas","color":"002a5c","logo":"https://a.espncdn.com/i/teamlogos/nfl/500/dal.png"},{"id":"7","abbr":"DEN","name":"Denver Broncos","short":"Broncos","slug":"denver-broncos","location":"Denver","color":"0a2343","logo":"https://a.espncdn.com/i/teamlogos/nfl/500/den.png"},{"id":"8","abbr":"DET","name":"Detroit Lions","short":"Lions","slug":"detroit-lions","location":"Detroit","color":"0076b6","logo":"https://a.espncdn.com/i/teamlogos/nfl/500/det.png"},{"id":"9","abbr":"GB","name":"Green Bay Packers","short":"Packers","slug":"green-bay-packers","location":"Green Bay","color":"204e32","logo":"https://a.espncdn.com/i/teamlogos/nfl/500/gb.png"},{"id":"34","abbr":"HOU","name":"Houston Texans","short":"Texans","slug":"houston-texans","location":"Houston","color":"00143f","logo":"https://a.espncdn.com/i/teamlogos/nfl/500/hou.png"},{"id":"11","abbr":"IND","name":"Indianapolis Colts","short":"Colts","slug":"indianapolis-colts","location":"Indianapolis","color":"003b75","logo":"https://a.espncdn.com/i/teamlogos/nfl/500/ind.png"},{"id":"30","abbr":"JAX","name":"Jacksonville Jaguars","short":"Jaguars","slug":"jacksonville-jaguars","location":"Jacksonville","color":"007487","logo":"https://a.espncdn.com/i/teamlogos/nfl/500/jax.png"},{"id":"12","abbr":"KC","name":"Kansas City Chiefs","short":"Chiefs","slug":"kansas-city-chiefs","location":"Kansas City","color":"e31837","logo":"https://a.espncdn.com/i/teamlogos/nfl/500/kc.png"},{"id":"13","abbr":"LV","name":"Las Vegas Raiders","short":"Raiders","slug":"las-vegas-raiders","location":"Las Vegas","color":"000000","logo":"https://a.espncdn.com/i/teamlogos/nfl/500/lv.png"},{"id":"24","abbr":"LAC","name":"Los Angeles Chargers","short":"Chargers","slug":"los-angeles-chargers","location":"Los Angeles","color":"0080c6","logo":"https://a.espncdn.com/i/teamlogos/nfl/500/lac.png"},{"id":"14","abbr":"LAR","name":"Los Angeles Rams","short":"Rams","slug":"los-angeles-rams","location":"Los Angeles","color":"003594","logo":"https://a.espncdn.com/i/teamlogos/nfl/500/lar.png"},{"id":"15","abbr":"MIA","name":"Miami Dolphins","short":"Dolphins","slug":"miami-dolphins","location":"Miami","color":"008e97","logo":"https://a.espncdn.com/i/teamlogos/nfl/500/mia.png"},{"id":"16","abbr":"MIN","name":"Minnesota Vikings","short":"Vikings","slug":"minnesota-vikings","location":"Minnesota","color":"4f2683","logo":"https://a.espncdn.com/i/teamlogos/nfl/500/min.png"},{"id":"17","abbr":"NE","name":"New England Patriots","short":"Patriots","slug":"new-england-patriots","location":"New England","color":"002a5c","logo":"https://a.espncdn.com/i/teamlogos/nfl/500/ne.png"},{"id":"18","abbr":"NO","name":"New Orleans Saints","short":"Saints","slug":"new-orleans-saints","location":"New Orleans","color":"d3bc8d","logo":"https://a.espncdn.com/i/teamlogos/nfl/500/no.png"},{"id":"19","abbr":"NYG","name":"New York Giants","short":"Giants","slug":"new-york-giants","location":"New York","color":"003c7f","logo":"https://a.espncdn.com/i/teamlogos/nfl/500/nyg.png"},{"id":"20","abbr":"NYJ","name":"New York Jets","short":"Jets","slug":"new-york-jets","location":"New York","color":"115740","logo":"https://a.espncdn.com/i/teamlogos/nfl/500/nyj.png"},{"id":"21","abbr":"PHI","name":"Philadelphia Eagles","short":"Eagles","slug":"philadelphia-eagles","location":"Philadelphia","color":"06424d","logo":"https://a.espncdn.com/i/teamlogos/nfl/500/phi.png"},{"id":"23","abbr":"PIT","name":"Pittsburgh Steelers","short":"Steelers","slug":"pittsburgh-steelers","location":"Pittsburgh","color":"000000","logo":"https://a.espncdn.com/i/teamlogos/nfl/500/pit.png"},{"id":"25","abbr":"SF","name":"San Francisco 49ers","short":"49ers","slug":"san-francisco-49ers","location":"San Francisco","color":"aa0000","logo":"https://a.espncdn.com/i/teamlogos/nfl/500/sf.png"},{"id":"26","abbr":"SEA","name":"Seattle Seahawks","short":"Seahawks","slug":"seattle-seahawks","location":"Seattle","color":"002a5c","logo":"https://a.espncdn.com/i/teamlogos/nfl/500/sea.png"},{"id":"27","abbr":"TB","name":"Tampa Bay Buccaneers","short":"Buccaneers","slug":"tampa-bay-buccaneers","location":"Tampa Bay","color":"bd1c36","logo":"https://a.espncdn.com/i/teamlogos/nfl/500/tb.png"},{"id":"10","abbr":"TEN","name":"Tennessee Titans","short":"Titans","slug":"tennessee-titans","location":"Tennessee","color":"4495d2","logo":"https://a.espncdn.com/i/teamlogos/nfl/500/ten.png"},{"id":"28","abbr":"WSH","name":"Washington Commanders","short":"Commanders","slug":"washington-commanders","location":"Washington","color":"5a1414","logo":"https://a.espncdn.com/i/teamlogos/nfl/500/wsh.png"}],"nba":[{"id":"1","abbr":"ATL","name":"Atlanta Hawks","short":"Hawks","slug":"atlanta-hawks","location":"Atlanta","color":"c8102e","logo":"https://a.espncdn.com/i/teamlogos/nba/500/atl.png"},{"id":"2","abbr":"BOS","name":"Boston Celtics","short":"Celtics","slug":"boston-celtics","location":"Boston","color":"008348","logo":"https://a.espncdn.com/i/teamlogos/nba/500/bos.png"},{"id":"17","abbr":"BKN","name":"Brooklyn Nets","short":"Nets","slug":"brooklyn-nets","location":"Brooklyn","color":"000000","logo":"https://a.espncdn.com/i/teamlogos/nba/500/bkn.png"},{"id":"30","abbr":"CHA","name":"Charlotte Hornets","short":"Hornets","slug":"charlotte-hornets","location":"Charlotte","color":"008ca8","logo":"https://a.espncdn.com/i/teamlogos/nba/500/cha.png"},{"id":"4","abbr":"CHI","name":"Chicago Bulls","short":"Bulls","slug":"chicago-bulls","location":"Chicago","color":"ce1141","logo":"https://a.espncdn.com/i/teamlogos/nba/500/chi.png"},{"id":"5","abbr":"CLE","name":"Cleveland Cavaliers","short":"Cavaliers","slug":"cleveland-cavaliers","location":"Cleveland","color":"860038","logo":"https://a.espncdn.com/i/teamlogos/nba/500/cle.png"},{"id":"6","abbr":"DAL","name":"Dallas Mavericks","short":"Mavericks","slug":"dallas-mavericks","location":"Dallas","color":"0064b1","logo":"https://a.espncdn.com/i/teamlogos/nba/500/dal.png"},{"id":"7","abbr":"DEN","name":"Denver Nuggets","short":"Nuggets","slug":"denver-nuggets","location":"Denver","color":"0e2240","logo":"https://a.espncdn.com/i/teamlogos/nba/500/den.png"},{"id":"8","abbr":"DET","name":"Detroit Pistons","short":"Pistons","slug":"detroit-pistons","location":"Detroit","color":"1d428a","logo":"https://a.espncdn.com/i/teamlogos/nba/500/det.png"},{"id":"9","abbr":"GS","name":"Golden State Warriors","short":"Warriors","slug":"golden-state-warriors","location":"Golden State","color":"fdb927","logo":"https://a.espncdn.com/i/teamlogos/nba/500/gs.png"},{"id":"10","abbr":"HOU","name":"Houston Rockets","short":"Rockets","slug":"houston-rockets","location":"Houston","color":"ce1141","logo":"https://a.espncdn.com/i/teamlogos/nba/500/hou.png"},{"id":"11","abbr":"IND","name":"Indiana Pacers","short":"Pacers","slug":"indiana-pacers","location":"Indiana","color":"0c2340","logo":"https://a.espncdn.com/i/teamlogos/nba/500/ind.png"},{"id":"12","abbr":"LAC","name":"LA Clippers","short":"Clippers","slug":"la-clippers","location":"LA","color":"12173f","logo":"https://a.espncdn.com/i/teamlogos/nba/500/lac.png"},{"id":"13","abbr":"LAL","name":"Los Angeles Lakers","short":"Lakers","slug":"los-angeles-lakers","location":"Los Angeles","color":"552583","logo":"https://a.espncdn.com/i/teamlogos/nba/500/lal.png"},{"id":"29","abbr":"MEM","name":"Memphis Grizzlies","short":"Grizzlies","slug":"memphis-grizzlies","location":"Memphis","color":"5d76a9","logo":"https://a.espncdn.com/i/teamlogos/nba/500/mem.png"},{"id":"14","abbr":"MIA","name":"Miami Heat","short":"Heat","slug":"miami-heat","location":"Miami","color":"98002e","logo":"https://a.espncdn.com/i/teamlogos/nba/500/mia.png"},{"id":"15","abbr":"MIL","name":"Milwaukee Bucks","short":"Bucks","slug":"milwaukee-bucks","location":"Milwaukee","color":"00471b","logo":"https://a.espncdn.com/i/teamlogos/nba/500/mil.png"},{"id":"16","abbr":"MIN","name":"Minnesota Timberwolves","short":"Timberwolves","slug":"minnesota-timberwolves","location":"Minnesota","color":"266092","logo":"https://a.espncdn.com/i/teamlogos/nba/500/min.png"},{"id":"3","abbr":"NO","name":"New Orleans Pelicans","short":"Pelicans","slug":"new-orleans-pelicans","location":"New Orleans","color":"0a2240","logo":"https://a.espncdn.com/i/teamlogos/nba/500/no.png"},{"id":"18","abbr":"NY","name":"New York Knicks","short":"Knicks","slug":"new-york-knicks","location":"New York","color":"1d428a","logo":"https://a.espncdn.com/i/teamlogos/nba/500/ny.png"},{"id":"25","abbr":"OKC","name":"Oklahoma City Thunder","short":"Thunder","slug":"oklahoma-city-thunder","location":"Oklahoma City","color":"007ac1","logo":"https://a.espncdn.com/i/teamlogos/nba/500/okc.png"},{"id":"19","abbr":"ORL","name":"Orlando Magic","short":"Magic","slug":"orlando-magic","location":"Orlando","color":"0150b5","logo":"https://a.espncdn.com/i/teamlogos/nba/500/orl.png"},{"id":"20","abbr":"PHI","name":"Philadelphia 76ers","short":"76ers","slug":"philadelphia-76ers","location":"Philadelphia","color":"1d428a","logo":"https://a.espncdn.com/i/teamlogos/nba/500/phi.png"},{"id":"21","abbr":"PHX","name":"Phoenix Suns","short":"Suns","slug":"phoenix-suns","location":"Phoenix","color":"29127a","logo":"https://a.espncdn.com/i/teamlogos/nba/500/phx.png"},{"id":"22","abbr":"POR","name":"Portland Trail Blazers","short":"Trail Blazers","slug":"portland-trail-blazers","location":"Portland","color":"e03a3e","logo":"https://a.espncdn.com/i/teamlogos/nba/500/por.png"},{"id":"23","abbr":"SAC","name":"Sacramento Kings","short":"Kings","slug":"sacramento-kings","location":"Sacramento","color":"5a2d81","logo":"https://a.espncdn.com/i/teamlogos/nba/500/sac.png"},{"id":"24","abbr":"SA","name":"San Antonio Spurs","short":"Spurs","slug":"san-antonio-spurs","location":"San Antonio","color":"000000","logo":"https://a.espncdn.com/i/teamlogos/nba/500/sa.png"},{"id":"28","abbr":"TOR","name":"Toronto Raptors","short":"Raptors","slug":"toronto-raptors","location":"Toronto","color":"d91244","logo":"https://a.espncdn.com/i/teamlogos/nba/500/tor.png"},{"id":"26","abbr":"UTAH","name":"Utah Jazz","short":"Jazz","slug":"utah-jazz","location":"Utah","color":"4e008e","logo":"https://a.espncdn.com/i/teamlogos/nba/500/utah.png"},{"id":"27","abbr":"WSH","name":"Washington Wizards","short":"Wizards","slug":"washington-wizards","location":"Washington","color":"e31837","logo":"https://a.espncdn.com/i/teamlogos/nba/500/wsh.png"}],"mlb":[{"id":"29","abbr":"ARI","name":"Arizona Diamondbacks","short":"Diamondbacks","slug":"arizona-diamondbacks","location":"Arizona","color":"aa182c","logo":"https://a.espncdn.com/i/teamlogos/mlb/500/ari.png"},{"id":"11","abbr":"ATH","name":"Athletics","short":"Athletics","slug":"athletics","location":"Athletics","color":"003831","logo":"https://a.espncdn.com/i/teamlogos/mlb/500/ath.png"},{"id":"15","abbr":"ATL","name":"Atlanta Braves","short":"Braves","slug":"atlanta-braves","location":"Atlanta","color":"0c2340","logo":"https://a.espncdn.com/i/teamlogos/mlb/500/atl.png"},{"id":"1","abbr":"BAL","name":"Baltimore Orioles","short":"Orioles","slug":"baltimore-orioles","location":"Baltimore","color":"df4601","logo":"https://a.espncdn.com/i/teamlogos/mlb/500/bal.png"},{"id":"2","abbr":"BOS","name":"Boston Red Sox","short":"Red Sox","slug":"boston-red-sox","location":"Boston","color":"0d2b56","logo":"https://a.espncdn.com/i/teamlogos/mlb/500/bos.png"},{"id":"16","abbr":"CHC","name":"Chicago Cubs","short":"Cubs","slug":"chicago-cubs","location":"Chicago","color":"0e3386","logo":"https://a.espncdn.com/i/teamlogos/mlb/500/chc.png"},{"id":"4","abbr":"CHW","name":"Chicago White Sox","short":"White Sox","slug":"chicago-white-sox","location":"Chicago","color":"000000","logo":"https://a.espncdn.com/i/teamlogos/mlb/500/chw.png"},{"id":"17","abbr":"CIN","name":"Cincinnati Reds","short":"Reds","slug":"cincinnati-reds","location":"Cincinnati","color":"c6011f","logo":"https://a.espncdn.com/i/teamlogos/mlb/500/cin.png"},{"id":"5","abbr":"CLE","name":"Cleveland Guardians","short":"Guardians","slug":"cleveland-guardians","location":"Cleveland","color":"002b5c","logo":"https://a.espncdn.com/i/teamlogos/mlb/500/cle.png"},{"id":"27","abbr":"COL","name":"Colorado Rockies","short":"Rockies","slug":"colorado-rockies","location":"Colorado","color":"33006f","logo":"https://a.espncdn.com/i/teamlogos/mlb/500/col.png"},{"id":"6","abbr":"DET","name":"Detroit Tigers","short":"Tigers","slug":"detroit-tigers","location":"Detroit","color":"0a2240","logo":"https://a.espncdn.com/i/teamlogos/mlb/500/det.png"},{"id":"18","abbr":"HOU","name":"Houston Astros","short":"Astros","slug":"houston-astros","location":"Houston","color":"002d62","logo":"https://a.espncdn.com/i/teamlogos/mlb/500/hou.png"},{"id":"7","abbr":"KC","name":"Kansas City Royals","short":"Royals","slug":"kansas-city-royals","location":"Kansas City","color":"004687","logo":"https://a.espncdn.com/i/teamlogos/mlb/500/kc.png"},{"id":"3","abbr":"LAA","name":"Los Angeles Angels","short":"Angels","slug":"los-angeles-angels","location":"Los Angeles","color":"ba0021","logo":"https://a.espncdn.com/i/teamlogos/mlb/500/laa.png"},{"id":"19","abbr":"LAD","name":"Los Angeles Dodgers","short":"Dodgers","slug":"los-angeles-dodgers","location":"Los Angeles","color":"005a9c","logo":"https://a.espncdn.com/i/teamlogos/mlb/500/lad.png"},{"id":"28","abbr":"MIA","name":"Miami Marlins","short":"Marlins","slug":"miami-marlins","location":"Miami","color":"00a3e0","logo":"https://a.espncdn.com/i/teamlogos/mlb/500/mia.png"},{"id":"8","abbr":"MIL","name":"Milwaukee Brewers","short":"Brewers","slug":"milwaukee-brewers","location":"Milwaukee","color":"13294b","logo":"https://a.espncdn.com/i/teamlogos/mlb/500/mil.png"},{"id":"9","abbr":"MIN","name":"Minnesota Twins","short":"Twins","slug":"minnesota-twins","location":"Minnesota","color":"031f40","logo":"https://a.espncdn.com/i/teamlogos/mlb/500/min.png"},{"id":"21","abbr":"NYM","name":"New York Mets","short":"Mets","slug":"new-york-mets","location":"New York","color":"002d72","logo":"https://a.espncdn.com/i/teamlogos/mlb/500/nym.png"},{"id":"10","abbr":"NYY","name":"New York Yankees","short":"Yankees","slug":"new-york-yankees","location":"New York","color":"132448","logo":"https://a.espncdn.com/i/teamlogos/mlb/500/nyy.png"},{"id":"22","abbr":"PHI","name":"Philadelphia Phillies","short":"Phillies","slug":"philadelphia-phillies","location":"Philadelphia","color":"e81828","logo":"https://a.espncdn.com/i/teamlogos/mlb/500/phi.png"},{"id":"23","abbr":"PIT","name":"Pittsburgh Pirates","short":"Pirates","slug":"pittsburgh-pirates","location":"Pittsburgh","color":"000000","logo":"https://a.espncdn.com/i/teamlogos/mlb/500/pit.png"},{"id":"25","abbr":"SD","name":"San Diego Padres","short":"Padres","slug":"san-diego-padres","location":"San Diego","color":"2f241d","logo":"https://a.espncdn.com/i/teamlogos/mlb/500/sd.png"},{"id":"26","abbr":"SF","name":"San Francisco Giants","short":"Giants","slug":"san-francisco-giants","location":"San Francisco","color":"000000","logo":"https://a.espncdn.com/i/teamlogos/mlb/500/sf.png"},{"id":"12","abbr":"SEA","name":"Seattle Mariners","short":"Mariners","slug":"seattle-mariners","location":"Seattle","color":"005c5c","logo":"https://a.espncdn.com/i/teamlogos/mlb/500/sea.png"},{"id":"24","abbr":"STL","name":"St. Louis Cardinals","short":"Cardinals","slug":"st-louis-cardinals","location":"St. Louis","color":"be0a14","logo":"https://a.espncdn.com/i/teamlogos/mlb/500/stl.png"},{"id":"30","abbr":"TB","name":"Tampa Bay Rays","short":"Rays","slug":"tampa-bay-rays","location":"Tampa Bay","color":"092c5c","logo":"https://a.espncdn.com/i/teamlogos/mlb/500/tb.png"},{"id":"13","abbr":"TEX","name":"Texas Rangers","short":"Rangers","slug":"texas-rangers","location":"Texas","color":"003278","logo":"https://a.espncdn.com/i/teamlogos/mlb/500/tex.png"},{"id":"14","abbr":"TOR","name":"Toronto Blue Jays","short":"Blue Jays","slug":"toronto-blue-jays","location":"Toronto","color":"134a8e","logo":"https://a.espncdn.com/i/teamlogos/mlb/500/tor.png"},{"id":"20","abbr":"WSH","name":"Washington Nationals","short":"Nationals","slug":"washington-nationals","location":"Washington","color":"ab0003","logo":"https://a.espncdn.com/i/teamlogos/mlb/500/wsh.png"}],"mls":[{"id":"18418","abbr":"ATL","name":"Atlanta United FC","short":"Atlanta","slug":"usa.atlanta_united_fc","location":"Atlanta United FC","color":"9d2235","logo":"https://a.espncdn.com/i/teamlogos/soccer/500/18418.png"},{"id":"20906","abbr":"ATX","name":"Austin FC","short":"Austin","slug":"austin_fc","location":"Austin FC","color":"00b140","logo":"https://a.espncdn.com/i/teamlogos/soccer/500/20906.png"},{"id":"9720","abbr":"MTL","name":"CF Montréal","short":"CF Montréal","slug":"usa.usl.1.montreal","location":"CF Montréal","color":"003da6","logo":"https://a.espncdn.com/i/teamlogos/soccer/500/9720.png"},{"id":"21300","abbr":"CLT","name":"Charlotte FC","short":"Charlotte","slug":"charlotte_fc","location":"Charlotte FC","color":"0085ca","logo":"https://a.espncdn.com/i/teamlogos/soccer/500/21300.png"},{"id":"182","abbr":"CHI","name":"Chicago Fire FC","short":"Chicago","slug":"usa.chicago","location":"Chicago Fire FC","color":"7ccdef","logo":"https://a.espncdn.com/i/teamlogos/soccer/500/182.png"},{"id":"184","abbr":"COL","name":"Colorado Rapids","short":"Colorado","slug":"usa.colorado","location":"Colorado Rapids","color":"8a2432","logo":"https://a.espncdn.com/i/teamlogos/soccer/500/184.png"},{"id":"183","abbr":"CLB","name":"Columbus Crew","short":"Columbus","slug":"usa.columbus","location":"Columbus Crew","color":"000000","logo":"https://a.espncdn.com/i/teamlogos/soccer/500/183.png"},{"id":"193","abbr":"DC","name":"D.C. United","short":"D.C. United","slug":"usa.dc_united","location":"D.C. United","color":"000000","logo":"https://a.espncdn.com/i/teamlogos/soccer/500/193.png"},{"id":"18267","abbr":"CIN","name":"FC Cincinnati","short":"Cincinnati","slug":"fc_cincinnati","location":"FC Cincinnati","color":"003087","logo":"https://a.espncdn.com/i/teamlogos/soccer/500/18267.png"},{"id":"185","abbr":"DAL","name":"FC Dallas","short":"Dallas","slug":"usa.dallas","location":"FC Dallas","color":"c6093b","logo":"https://a.espncdn.com/i/teamlogos/soccer/500/185.png"},{"id":"6077","abbr":"HOU","name":"Houston Dynamo FC","short":"Houston","slug":"usa.houston","location":"Houston Dynamo FC","color":"ff6b00","logo":"https://a.espncdn.com/i/teamlogos/soccer/500/6077.png"},{"id":"20232","abbr":"MIA","name":"Inter Miami CF","short":"Miami","slug":"usa.inter_miami","location":"Inter Miami CF","color":"231f20","logo":"https://a.espncdn.com/i/teamlogos/soccer/500/20232.png"},{"id":"187","abbr":"LA","name":"LA Galaxy","short":"LA Galaxy","slug":"usa.los_angeles","location":"LA Galaxy","color":"00235d","logo":"https://a.espncdn.com/i/teamlogos/soccer/500/187.png"},{"id":"18966","abbr":"LAFC","name":"LAFC","short":"LAFC","slug":"usa.lafc","location":"LAFC","color":"000000","logo":"https://a.espncdn.com/i/teamlogos/soccer/500/18966.png"},{"id":"17362","abbr":"MIN","name":"Minnesota United FC","short":"Minnesota","slug":"usa.minnesota_united_fc","location":"Minnesota United FC","color":"000000","logo":"https://a.espncdn.com/i/teamlogos/soccer/500/17362.png"},{"id":"18986","abbr":"NSH","name":"Nashville SC","short":"Nashville","slug":"nashville_sc","location":"Nashville SC","color":"ece83a","logo":"https://a.espncdn.com/i/teamlogos/soccer/500/18986.png"},{"id":"189","abbr":"NE","name":"New England Revolution","short":"New England","slug":"usa.new_england","location":"New England Revolution","color":"022166","logo":"https://a.espncdn.com/i/teamlogos/soccer/500/189.png"},{"id":"17606","abbr":"NYC","name":"New York City FC","short":"NYCFC","slug":"usa.nyc_fc","location":"New York City FC","color":"9fd2ff","logo":"https://a.espncdn.com/i/teamlogos/soccer/500/17606.png"},{"id":"12011","abbr":"ORL","name":"Orlando City SC","short":"Orlando","slug":"usa.orlando_city_sc","location":"Orlando City SC","color":"60269e","logo":"https://a.espncdn.com/i/teamlogos/soccer/500/12011.png"},{"id":"10739","abbr":"PHI","name":"Philadelphia Union","short":"Philadelphia","slug":"usa.philadelphia","location":"Philadelphia Union","color":"051f31","logo":"https://a.espncdn.com/i/teamlogos/soccer/500/10739.png"},{"id":"9723","abbr":"POR","name":"Portland Timbers","short":"Portland","slug":"usa.portland","location":"Portland Timbers","color":"2c5234","logo":"https://a.espncdn.com/i/teamlogos/soccer/500/9723.png"},{"id":"4771","abbr":"RSL","name":"Real Salt Lake","short":"Salt Lake","slug":"usa.real_salt_lake","location":"Real Salt Lake","color":"a32035","logo":"https://a.espncdn.com/i/teamlogos/soccer/500/4771.png"},{"id":"190","abbr":"RBNY","name":"Red Bull New York","short":"Red Bull NY","slug":"usa.new_york","location":"Red Bull New York","color":"ba0c2f","logo":"https://a.espncdn.com/i/teamlogos/soccer/500/190.png"},{"id":"22529","abbr":"SD","name":"San Diego FC","short":"San Diego","slug":"san_diego_fc","location":"San Diego FC","color":"697a7C","logo":"https://a.espncdn.com/i/teamlogos/soccer/500/22529.png"},{"id":"191","abbr":"SJ","name":"San Jose Earthquakes","short":"San Jose","slug":"usa.san_jose","location":"San Jose Earthquakes","color":"003da6","logo":"https://a.espncdn.com/i/teamlogos/soccer/500/191.png"},{"id":"9726","abbr":"SEA","name":"Seattle Sounders FC","short":"Seattle","slug":"usa.seattle","location":"Seattle Sounders FC","color":"2dc84d","logo":"https://a.espncdn.com/i/teamlogos/soccer/500/9726.png"},{"id":"186","abbr":"SKC","name":"Sporting Kansas City","short":"Kansas City","slug":"usa.kansas_city","location":"Sporting Kansas City","color":"a7c6ed","logo":"https://a.espncdn.com/i/teamlogos/soccer/500/186.png"},{"id":"21812","abbr":"STL","name":"St. Louis CITY SC","short":"St. Louis","slug":"st._louis_city_sc","location":"St. Louis CITY SC","color":"ec1458","logo":"https://a.espncdn.com/i/teamlogos/soccer/500/21812.png"},{"id":"7318","abbr":"TOR","name":"Toronto FC","short":"Toronto","slug":"usa.toronto_fc","location":"Toronto FC","color":"aa182c","logo":"https://a.espncdn.com/i/teamlogos/soccer/500/7318.png"},{"id":"9727","abbr":"VAN","name":"Vancouver Whitecaps","short":"Vancouver","slug":"usa.vancouver","location":"Vancouver Whitecaps","color":"ffffff","logo":"https://a.espncdn.com/i/teamlogos/soccer/500/9727.png"}]}

const {
  Activity,
  ArrowUpRight,
  BarChart3,
  Bell,
  Bookmark,
  BookmarkFilled,
  Check,
  CheckCircle2,
  ChevronRight,
  Clock,
  Copy,
  ExternalLink,
  Eye,
  FileText,
  GitBranch,
  GitFork,
  LayoutDashboard,
  Loader2,
  MoreHorizontal,
  Plus,
  RefreshCw,
  Search,
  Settings,
  SlidersHorizontal,
  Users,
  X,
  Zap
} = icons

const TEAMS = [
  { abbr: 'ANA', id: 24, name: 'Anaheim Ducks', division: 'Pacific', conference: 'Western' },
  { abbr: 'BOS', id: 6, name: 'Boston Bruins', division: 'Atlantic', conference: 'Eastern' },
  { abbr: 'BUF', id: 7, name: 'Buffalo Sabres', division: 'Atlantic', conference: 'Eastern' },
  { abbr: 'CGY', id: 20, name: 'Calgary Flames', division: 'Pacific', conference: 'Western' },
  { abbr: 'CAR', id: 12, name: 'Carolina Hurricanes', division: 'Metropolitan', conference: 'Eastern' },
  { abbr: 'CHI', id: 16, name: 'Chicago Blackhawks', division: 'Central', conference: 'Western' },
  { abbr: 'COL', id: 21, name: 'Colorado Avalanche', division: 'Central', conference: 'Western' },
  { abbr: 'CBJ', id: 29, name: 'Columbus Blue Jackets', division: 'Metropolitan', conference: 'Eastern' },
  { abbr: 'DAL', id: 25, name: 'Dallas Stars', division: 'Central', conference: 'Western' },
  { abbr: 'DET', id: 17, name: 'Detroit Red Wings', division: 'Atlantic', conference: 'Eastern' },
  { abbr: 'EDM', id: 22, name: 'Edmonton Oilers', division: 'Pacific', conference: 'Western' },
  { abbr: 'FLA', id: 13, name: 'Florida Panthers', division: 'Atlantic', conference: 'Eastern' },
  { abbr: 'LAK', id: 26, name: 'Los Angeles Kings', division: 'Pacific', conference: 'Western' },
  { abbr: 'MIN', id: 30, name: 'Minnesota Wild', division: 'Central', conference: 'Western' },
  { abbr: 'MTL', id: 8, name: 'Montréal Canadiens', division: 'Atlantic', conference: 'Eastern' },
  { abbr: 'NSH', id: 18, name: 'Nashville Predators', division: 'Central', conference: 'Western' },
  { abbr: 'NJD', id: 1, name: 'New Jersey Devils', division: 'Metropolitan', conference: 'Eastern' },
  { abbr: 'NYI', id: 2, name: 'New York Islanders', division: 'Metropolitan', conference: 'Eastern' },
  { abbr: 'NYR', id: 3, name: 'New York Rangers', division: 'Metropolitan', conference: 'Eastern' },
  { abbr: 'OTT', id: 9, name: 'Ottawa Senators', division: 'Atlantic', conference: 'Eastern' },
  { abbr: 'PHI', id: 4, name: 'Philadelphia Flyers', division: 'Metropolitan', conference: 'Eastern' },
  { abbr: 'PIT', id: 5, name: 'Pittsburgh Penguins', division: 'Metropolitan', conference: 'Eastern' },
  { abbr: 'SJS', id: 28, name: 'San Jose Sharks', division: 'Pacific', conference: 'Western' },
  { abbr: 'SEA', id: 55, name: 'Seattle Kraken', division: 'Pacific', conference: 'Western' },
  { abbr: 'STL', id: 19, name: 'St. Louis Blues', division: 'Central', conference: 'Western' },
  { abbr: 'TBL', id: 14, name: 'Tampa Bay Lightning', division: 'Atlantic', conference: 'Eastern' },
  { abbr: 'TOR', id: 10, name: 'Toronto Maple Leafs', division: 'Atlantic', conference: 'Eastern' },
  { abbr: 'UTA', id: 59, name: 'Utah Mammoth', division: 'Central', conference: 'Western' },
  { abbr: 'VAN', id: 23, name: 'Vancouver Canucks', division: 'Pacific', conference: 'Western' },
  { abbr: 'VGK', id: 54, name: 'Vegas Golden Knights', division: 'Pacific', conference: 'Western' },
  { abbr: 'WSH', id: 15, name: 'Washington Capitals', division: 'Metropolitan', conference: 'Eastern' },
  { abbr: 'WPG', id: 52, name: 'Winnipeg Jets', division: 'Central', conference: 'Western' }
]

const TEAM_BY_ABBR = Object.fromEntries(TEAMS.map(team => [team.abbr, team]))
const TEAM_CODES = new Set(TEAMS.map(team => team.abbr))

// LEAGUE FOUNDATION START
const NHL_TEAM_DETAILS = {
  ANA: ['25', 'ANA', 'Anaheim', 'Ducks'],
  BOS: ['1', 'BOS', 'Boston', 'Bruins'],
  BUF: ['2', 'BUF', 'Buffalo', 'Sabres'],
  CGY: ['3', 'CGY', 'Calgary', 'Flames'],
  CAR: ['7', 'CAR', 'Carolina', 'Hurricanes'],
  CHI: ['4', 'CHI', 'Chicago', 'Blackhawks'],
  COL: ['17', 'COL', 'Colorado', 'Avalanche'],
  CBJ: ['29', 'CBJ', 'Columbus', 'Blue Jackets'],
  DAL: ['9', 'DAL', 'Dallas', 'Stars'],
  DET: ['5', 'DET', 'Detroit', 'Red Wings'],
  EDM: ['6', 'EDM', 'Edmonton', 'Oilers'],
  FLA: ['26', 'FLA', 'Florida', 'Panthers'],
  LAK: ['8', 'LA', 'Los Angeles', 'Kings'],
  MIN: ['30', 'MIN', 'Minnesota', 'Wild'],
  MTL: ['10', 'MTL', 'Montréal', 'Canadiens'],
  NSH: ['27', 'NSH', 'Nashville', 'Predators'],
  NJD: ['11', 'NJ', 'New Jersey', 'Devils'],
  NYI: ['12', 'NYI', 'New York', 'Islanders'],
  NYR: ['13', 'NYR', 'New York', 'Rangers'],
  OTT: ['14', 'OTT', 'Ottawa', 'Senators'],
  PHI: ['15', 'PHI', 'Philadelphia', 'Flyers'],
  PIT: ['16', 'PIT', 'Pittsburgh', 'Penguins'],
  SJS: ['18', 'SJ', 'San Jose', 'Sharks'],
  SEA: ['124292', 'SEA', 'Seattle', 'Kraken'],
  STL: ['19', 'STL', 'St. Louis', 'Blues'],
  TBL: ['20', 'TB', 'Tampa Bay', 'Lightning'],
  TOR: ['21', 'TOR', 'Toronto', 'Maple Leafs'],
  UTA: ['129764', 'UTAH', 'Utah', 'Mammoth'],
  VAN: ['22', 'VAN', 'Vancouver', 'Canucks'],
  VGK: ['37', 'VGK', 'Vegas', 'Golden Knights'],
  WSH: ['23', 'WSH', 'Washington', 'Capitals'],
  WPG: ['28', 'WPG', 'Winnipeg', 'Jets']
}

const LEAGUE_CAPABILITIES = Object.freeze({
  scoreboard: true,
  schedule: true,
  standings: true,
  roster: true,
  news: true,
  playerProfiles: true,
  movements: true,
  transactionGraph: true
})

const NHL_CANONICAL_TEAMS = Object.freeze(TEAMS.map(team => {
  const [espnId, espnAbbr, location, short] = NHL_TEAM_DETAILS[team.abbr]
  return Object.freeze({
    id: `nhl:${team.abbr}`,
    leagueId: 'nhl',
    abbr: team.abbr,
    name: team.name,
    short,
    location,
    logo: `https://assets.nhle.com/logos/nhl/svg/${team.abbr}_light.svg`,
    providerIds: Object.freeze({ espn: espnId, nhl: String(team.id) }),
    providerAbbrs: Object.freeze({ espn: espnAbbr, nhl: team.abbr })
  })
}))

const GENERIC_CANONICAL_TEAMS = Object.fromEntries(Object.entries(GENERIC_TEAMS).map(([leagueId, teams]) => [
  leagueId,
  Object.freeze(teams.map(team => Object.freeze({
    id: `${leagueId}:${team.abbr}`,
    leagueId,
    abbr: team.abbr,
    name: team.name,
    short: team.short,
    location: team.location,
    logo: team.logo,
    providerIds: Object.freeze({ espn: String(team.id) }),
    providerAbbrs: Object.freeze({ espn: team.abbr })
  })))
]))

const CANONICAL_TEAMS = Object.freeze({ nhl: NHL_CANONICAL_TEAMS, ...GENERIC_CANONICAL_TEAMS })
const identityLeaguePayload = payload => payload
const espnSiteBase = adapter => `https://site.api.espn.com/apis/site/v2/sports/${adapter.sport}/${adapter.providerLeague}`

const LEAGUE_ADAPTERS = Object.freeze(Object.fromEntries([
  { id: 'nhl', label: 'NHL', emoji: '🏒', sport: 'hockey', providerLeague: 'nhl', teams: CANONICAL_TEAMS.nhl, defaultTeamId: 'nhl:TOR' },
  ...Object.values(GENERIC_LEAGUES).map(league => ({
    id: league.id,
    label: league.label,
    emoji: league.emoji,
    sport: league.sport,
    providerLeague: league.league,
    teams: CANONICAL_TEAMS[league.id],
    defaultTeamId: `${league.id}:${GENERIC_TEAMS[league.id].find(team => team.id === league.defaultTeam).abbr}`
  }))
].map(metadata => {
  const adapter = {
    ...metadata,
    capabilities: LEAGUE_CAPABILITIES,
    scoreboardUrl: () => `${espnSiteBase(adapter)}/scoreboard?limit=100`,
    scheduleUrl: teamId => {
      const espnId = providerTeamId(adapter.id, teamId)
      return espnId === null ? '' : `${espnSiteBase(adapter)}/teams/${encodeURIComponent(espnId)}/schedule`
    },
    normalizeScoreboard: payload => normalizeEspnScoreboard(adapter.id, payload),
    normalizeSchedule: payload => normalizeEspnSchedule(adapter.id, payload)
  }
  return [adapter.id, Object.freeze(adapter)]
})))

const CANONICAL_TEAM_LOOKUPS = Object.freeze(Object.fromEntries(Object.entries(CANONICAL_TEAMS).map(([leagueId, teams]) => {
  const lookup = new Map()
  for (const team of teams) {
    lookup.set(team.id, team)
    lookup.set(team.abbr, team)
    lookup.set(leagueId === 'nhl' ? team.providerIds.nhl : team.providerIds.espn, team)
  }
  return [leagueId, lookup]
})))

const PROVIDER_TEAM_LOOKUPS = Object.freeze(Object.fromEntries(Object.entries(CANONICAL_TEAMS).map(([leagueId, teams]) => {
  const providers = {}
  for (const provider of ['espn', 'nhl']) {
    const lookup = new Map()
    for (const team of teams) {
      const id = team.providerIds[provider]
      const abbr = team.providerAbbrs[provider]
      if (typeof id === 'string') lookup.set(id.toUpperCase(), team)
      if (typeof abbr === 'string') lookup.set(abbr.toUpperCase(), team)
    }
    if (provider === 'espn' && leagueId === 'nhl') lookup.set('UTA', teams.find(team => team.abbr === 'UTA'))
    providers[provider] = lookup
  }
  return [leagueId, Object.freeze(providers)]
})))

function leagueAdapter(leagueId) {
  return typeof leagueId === 'string' && Object.hasOwn(LEAGUE_ADAPTERS, leagueId)
    ? LEAGUE_ADAPTERS[leagueId]
    : null
}

function leagueTeams(leagueId) {
  return leagueAdapter(leagueId)?.teams || []
}

function canonicalTeam(leagueId, teamId) {
  if (!leagueAdapter(leagueId)) return null
  if (typeof teamId !== 'string') return null
  if (teamId.includes(':') && !teamId.startsWith(`${leagueId}:`)) return null
  return CANONICAL_TEAM_LOOKUPS[leagueId].get(teamId) || null
}

function providerTeamId(leagueId, teamId, provider = 'espn') {
  if (typeof provider !== 'string') return null
  const team = canonicalTeam(leagueId, teamId)
  const providerId = team?.providerIds?.[provider]
  return typeof providerId === 'string' ? providerId : null
}

function providerCanonicalTeam(leagueId, providerValue, provider = 'espn') {
  if (!leagueAdapter(leagueId) || typeof provider !== 'string' || !Object.hasOwn(PROVIDER_TEAM_LOOKUPS[leagueId], provider) || typeof providerValue !== 'string') return null
  const primitive = providerValue.trim()
  return primitive ? PROVIDER_TEAM_LOOKUPS[leagueId][provider].get(primitive.toUpperCase()) || null : null
}
// LEAGUE FOUNDATION END

const TEAM_NEWS_ALIASES = {
  ANA: ['anaheim ducks', 'ducks'], BOS: ['boston bruins', 'bruins'], BUF: ['buffalo sabres', 'sabres'],
  CGY: ['calgary flames', 'flames'], CAR: ['carolina hurricanes', 'hurricanes'], CHI: ['chicago blackhawks', 'blackhawks'],
  COL: ['colorado avalanche', 'avalanche'], CBJ: ['columbus blue jackets', 'blue jackets'], DAL: ['dallas stars'],
  DET: ['detroit red wings', 'red wings'], EDM: ['edmonton oilers', 'oilers'], FLA: ['florida panthers'],
  LAK: ['los angeles kings', 'la kings'], MIN: ['minnesota wild'], MTL: ['montreal canadiens', 'montréal canadiens', 'canadiens'],
  NSH: ['nashville predators', 'predators'], NJD: ['new jersey devils'], NYI: ['new york islanders', 'islanders'],
  NYR: ['new york rangers'], OTT: ['ottawa senators', 'senators'], PHI: ['philadelphia flyers', 'flyers'],
  PIT: ['pittsburgh penguins', 'penguins'], SJS: ['san jose sharks'], SEA: ['seattle kraken'],
  STL: ['st. louis blues', 'st louis blues'], TBL: ['tampa bay lightning'], TOR: ['toronto maple leafs', 'maple leafs', 'leafs'],
  UTA: ['utah mammoth'], VAN: ['vancouver canucks', 'canucks'], VGK: ['vegas golden knights', 'golden knights'],
  WSH: ['washington capitals', 'capitals'], WPG: ['winnipeg jets']
}
const AHL_AFFILIATES = {
  ANA: { id: 404, name: 'San Diego Gulls' }, BOS: { id: 309, name: 'Providence Bruins' }, BUF: { id: 323, name: 'Rochester Americans' },
  CGY: { id: 444, name: 'Calgary Wranglers' }, CAR: { id: 330, name: 'Chicago Wolves' }, CHI: { id: 372, name: 'Rockford IceHogs' },
  COL: { id: 419, name: 'Colorado Eagles' }, CBJ: { id: 373, name: 'Cleveland Monsters' }, DAL: { id: 380, name: 'Texas Stars' },
  DET: { id: 328, name: 'Grand Rapids Griffins' }, EDM: { id: 402, name: 'Bakersfield Condors' }, FLA: { id: 384, name: 'Charlotte Checkers' },
  LAK: { id: 403, name: 'Ontario Reign' }, MIN: { id: 389, name: 'Iowa Wild' }, MTL: { id: 415, name: 'Laval Rocket' },
  NSH: { id: 327, name: 'Milwaukee Admirals' }, NJD: { id: 390, name: 'Utica Comets' }, NYI: { id: 457, name: 'Hamilton Hammers' },
  NYR: { id: 307, name: 'Hartford Wolf Pack' }, OTT: { id: 413, name: 'Belleville Senators' }, PHI: { id: 313, name: 'Lehigh Valley Phantoms' },
  PIT: { id: 316, name: 'Wilkes-Barre/Scranton Penguins' }, SJS: { id: 405, name: 'San Jose Barracuda' }, SEA: { id: 445, name: 'Coachella Valley Firebirds' },
  STL: { id: 411, name: 'Springfield Thunderbirds' }, TBL: { id: 324, name: 'Syracuse Crunch' }, TOR: { id: 335, name: 'Toronto Marlies' },
  UTA: { id: 412, name: 'Tucson Roadrunners' }, VAN: { id: 440, name: 'Abbotsford Canucks' }, VGK: { id: 437, name: 'Henderson Silver Knights' },
  WSH: { id: 319, name: 'Hershey Bears' }, WPG: { id: 321, name: 'Manitoba Moose' }
}
const AHL_REGULAR_SEASONS = [94, 90, 86, 81, 77, 72, 68, 64, 60, 56, 52]
const BUILTIN_NEWS_SOURCES = [
  { id: 'thn', name: 'The Hockey News' },
  { id: 'nhl', name: 'NHL.com' },
  { id: 'espn', name: 'ESPN' },
  { id: 'cbs', name: 'CBS Sports' }
]
const DEFAULT_NEWS_SOURCE_STATE = Object.fromEntries(BUILTIN_NEWS_SOURCES.map(source => [source.id, true]))
const MLB_STATS_TEAM_IDS = { ARI: 109, ATH: 133, ATL: 144, BAL: 110, BOS: 111, CHC: 112, CHW: 145, CIN: 113, CLE: 114, COL: 115, DET: 116, HOU: 117, KC: 118, LAA: 108, LAD: 119, MIA: 146, MIL: 158, MIN: 142, NYM: 121, NYY: 147, PHI: 143, PIT: 134, SD: 135, SEA: 136, SF: 137, STL: 138, TB: 139, TEX: 140, TOR: 141, WSH: 120 }
const TRADE_RANGES = [
  { id: '1d', label: '24 hours', days: 1 },
  { id: '7d', label: '7 days', days: 7 },
  { id: '30d', label: '30 days', days: 30 },
  { id: '6mo', label: '6 months', days: 183 },
  { id: 'all', label: 'Available archive', days: null }
]
// PREFERENCES V2 START
const PREFERENCES_SCHEMA_VERSION = 2
const PREFERENCES_STORAGE_KEY = 'preferences-v2'
const PREFERENCE_LEAGUE_IDS = ['nhl', 'nfl', 'nba', 'mlb', 'mls']
const PREFERENCE_TRADE_RANGES = new Set(['1d', '7d', '30d', '6mo', 'all'])
const NHL_PREFERENCE_SECTIONS = new Set(['overview', 'games', 'news', 'trades', 'roster', 'compare'])
const GENERIC_PREFERENCE_SECTIONS = new Set(['overview', 'games', 'news', 'trades', 'standings', 'roster'])

function preferenceTeamIds(leagueId) {
  return new Set((LEAGUE_ADAPTERS[leagueId]?.teams || []).map(team => leagueId === 'nhl' ? team.abbr : team.providerIds.espn))
}

function defaultPreferenceTeamId(leagueId) {
  const team = LEAGUE_ADAPTERS[leagueId]?.teams.find(item => item.id === LEAGUE_ADAPTERS[leagueId].defaultTeamId)
  return leagueId === 'nhl' ? team?.abbr || 'TOR' : team?.providerIds.espn || ''
}

function createDefaultPreferencesV2() {
  const leagues = Object.fromEntries(PREFERENCE_LEAGUE_IDS.map(leagueId => {
    const defaultTeamId = defaultPreferenceTeamId(leagueId)
    const shared = { defaultTeamId, activeTeamId: defaultTeamId, followedTeamIds: [], openTeamIds: [], section: 'overview', showPreseason: false, tradeRange: '30d' }
    return [leagueId, leagueId === 'nhl' ? { ...shared, comparison: false, includeAffiliate: false, newsSources: { ...DEFAULT_NEWS_SOURCE_STATE }, customNewsSources: [] } : shared]
  }))
  return { schemaVersion: PREFERENCES_SCHEMA_VERSION, activeLeagueId: 'nhl', dense: false, notifyLive: Object.fromEntries(PREFERENCE_LEAGUE_IDS.map(id => [id, false])), leagues }
}

function getNotifyLive(leagueId) {
  const value = $preferences.get().notifyLive?.[leagueId]
  return Boolean(value)
}

function setNotifyLive(leagueId, enabled) {
  const current = $preferences.get()
  const notifyLive = { ...(current.notifyLive || {}), [leagueId]: Boolean(enabled) }
  $preferences.set({ ...current, notifyLive })
  pluginStorage?.set(PREFERENCES_STORAGE_KEY, { ...current, notifyLive })
}

function normalizePreferenceTeamId(leagueId, value, fallback) {
  return typeof value === 'string' && preferenceTeamIds(leagueId).has(value) ? value : fallback
}

function normalizePreferenceTeamList(leagueId, value, exclude, max = Infinity) {
  if (!Array.isArray(value)) return []
  const valid = preferenceTeamIds(leagueId)
  const result = []
  for (const id of value) {
    if (typeof id === 'string' && valid.has(id) && id !== exclude && !result.includes(id)) result.push(id)
    if (result.length >= max) break
  }
  return result
}

function normalizePreferenceCustomSources(value) {
  if (!Array.isArray(value)) return []
  return value.filter(item => item && typeof item.id === 'string' && typeof item.name === 'string' && /^https:\/\//i.test(item.url || ''))
    .map(item => ({ id: item.id, name: item.name.trim().slice(0, 48), url: item.url.trim() }))
    .filter(item => item.name)
}

function normalizeLeaguePreferencesV2(leagueId, value) {
  const defaults = createDefaultPreferencesV2().leagues[leagueId]
  const source = value && typeof value === 'object' ? value : {}
  const defaultTeamId = normalizePreferenceTeamId(leagueId, source.defaultTeamId, defaults.defaultTeamId)
  const activeTeamId = normalizePreferenceTeamId(leagueId, source.activeTeamId, defaultTeamId)
  const sections = leagueId === 'nhl' ? NHL_PREFERENCE_SECTIONS : GENERIC_PREFERENCE_SECTIONS
  const shared = {
    defaultTeamId,
    activeTeamId,
    followedTeamIds: normalizePreferenceTeamList(leagueId, source.followedTeamIds, defaultTeamId, 8),
    openTeamIds: normalizePreferenceTeamList(leagueId, source.openTeamIds, defaultTeamId),
    section: sections.has(source.section) ? source.section : 'overview',
    showPreseason: Boolean(source.showPreseason),
    tradeRange: PREFERENCE_TRADE_RANGES.has(source.tradeRange) ? source.tradeRange : '30d'
  }
  if (leagueId !== 'nhl') return shared
  const customNewsSources = normalizePreferenceCustomSources(source.customNewsSources)
  const sourceIds = [...Object.keys(DEFAULT_NEWS_SOURCE_STATE), ...customNewsSources.map(item => item.id)]
  return {
    ...shared,
    comparison: Boolean(source.comparison),
    includeAffiliate: Boolean(source.includeAffiliate),
    newsSources: Object.fromEntries(sourceIds.map(id => [id, source.newsSources?.[id] !== false])),
    customNewsSources
  }
}

function normalizePreferencesV2(value) {
  const source = value && typeof value === 'object' ? value : {}
  const defaults = createDefaultPreferencesV2()
  return {
    schemaVersion: PREFERENCES_SCHEMA_VERSION,
    activeLeagueId: PREFERENCE_LEAGUE_IDS.includes(source.activeLeagueId) ? source.activeLeagueId : defaults.activeLeagueId,
    dense: Boolean(source.dense),
    notifyLive: typeof source.notifyLive === 'object' && source.notifyLive ? Object.fromEntries(PREFERENCE_LEAGUE_IDS.map(leagueId => [leagueId, Boolean(source.notifyLive?.[leagueId])])) : defaults.notifyLive,
    leagues: Object.fromEntries(PREFERENCE_LEAGUE_IDS.map(leagueId => [leagueId, normalizeLeaguePreferencesV2(leagueId, source.leagues?.[leagueId])]))
  }
}

function migrateLegacyPreferencesV2(legacyNhl, legacySport) {
  const nhl = legacyNhl && typeof legacyNhl === 'object' ? legacyNhl : {}
  const sport = legacySport && typeof legacySport === 'object' ? legacySport : {}
  const defaults = createDefaultPreferencesV2()
  const activeLeagueId = PREFERENCE_LEAGUE_IDS.includes(sport.activeSport) ? sport.activeSport : 'nhl'
  const leagues = { ...defaults.leagues }
  leagues.nhl = normalizeLeaguePreferencesV2('nhl', {
    defaultTeamId: nhl.defaultTeam,
    activeTeamId: nhl.activeTeam,
    followedTeamIds: nhl.secondaryTeams,
    openTeamIds: nhl.openTeams,
    section: nhl.section,
    showPreseason: nhl.showPreseason,
    tradeRange: nhl.tradeRange,
    comparison: nhl.comparison,
    includeAffiliate: nhl.includeAhl,
    newsSources: nhl.newsSources,
    customNewsSources: nhl.customNewsSources
  })
  for (const leagueId of PREFERENCE_LEAGUE_IDS.filter(id => id !== 'nhl')) {
    leagues[leagueId] = normalizeLeaguePreferencesV2(leagueId, {
      defaultTeamId: sport.favoriteTeams?.[leagueId],
      activeTeamId: sport.activeTeams?.[leagueId],
      followedTeamIds: sport.followedTeams?.[leagueId],
      openTeamIds: sport.openTeams?.[leagueId],
      section: sport.sections?.[leagueId],
      showPreseason: sport.showPreseason?.[leagueId],
      tradeRange: sport.tradeRanges?.[leagueId]
    })
  }
  const nhlOwnsDense = Object.prototype.hasOwnProperty.call(nhl, 'dense')
  const sportOwnsDense = Object.prototype.hasOwnProperty.call(sport, 'dense')
  const dense = activeLeagueId === 'nhl' && nhlOwnsDense ? Boolean(nhl.dense)
    : activeLeagueId !== 'nhl' && sportOwnsDense ? Boolean(sport.dense)
      : sportOwnsDense ? Boolean(sport.dense)
        : nhlOwnsDense ? Boolean(nhl.dense)
          : false
  return normalizePreferencesV2({ schemaVersion: 2, activeLeagueId, dense, leagues })
}

function resolveStoredPreferencesV2(storedV2, legacyNhl, legacySport) {
  if (storedV2 && typeof storedV2 === 'object' && storedV2.schemaVersion === PREFERENCES_SCHEMA_VERSION) {
    const preferences = normalizePreferencesV2(storedV2)
    return { preferences, shouldPersist: JSON.stringify(preferences) !== JSON.stringify(storedV2) }
  }
  return { preferences: migrateLegacyPreferencesV2(legacyNhl, legacySport), shouldPersist: true }
}
// PREFERENCES V2 END

let pluginStorage = null
const $preferences = atom(createDefaultPreferencesV2())

function projectLegacyNhlPreferences(value) {
  const league = value.leagues.nhl
  return { defaultTeam: league.defaultTeamId, secondaryTeams: league.followedTeamIds, openTeams: league.openTeamIds, activeTeam: league.activeTeamId, section: league.section, comparison: league.comparison, showPreseason: league.showPreseason, dense: value.dense, tradeRange: league.tradeRange, includeAhl: league.includeAffiliate, newsSources: league.newsSources, customNewsSources: league.customNewsSources }
}

function projectLegacySportPreferences(value) {
  const generic = PREFERENCE_LEAGUE_IDS.filter(id => id !== 'nhl')
  return {
    activeSport: value.activeLeagueId,
    activeTeams: Object.fromEntries(generic.map(id => [id, value.leagues[id].activeTeamId])),
    favoriteTeams: Object.fromEntries(generic.map(id => [id, value.leagues[id].defaultTeamId])),
    followedTeams: Object.fromEntries(generic.map(id => [id, value.leagues[id].followedTeamIds])),
    openTeams: Object.fromEntries(generic.map(id => [id, value.leagues[id].openTeamIds])),
    sections: Object.fromEntries(generic.map(id => [id, value.leagues[id].section])),
    tradeRanges: Object.fromEntries(generic.map(id => [id, value.leagues[id].tradeRange])),
    showPreseason: Object.fromEntries(generic.map(id => [id, value.leagues[id].showPreseason])),
    dense: value.dense
  }
}

function commitPreferencesV2(value) {
  const next = normalizePreferencesV2(value)
  $preferences.set(next)
  pluginStorage?.set(PREFERENCES_STORAGE_KEY, next)
}

function updateLeaguePreferences(leagueId, update) {
  if (!PREFERENCE_LEAGUE_IDS.includes(leagueId)) return
  const current = $preferences.get()
  const league = current.leagues[leagueId]
  const nextLeague = typeof update === 'function' ? update(league) : { ...league, ...update }
  commitPreferencesV2({ ...current, leagues: { ...current.leagues, [leagueId]: nextLeague } })
}

function useNhlPreferences() { return projectLegacyNhlPreferences(useValue($preferences)) }
function currentNhlPreferences() { return projectLegacyNhlPreferences($preferences.get()) }
function useSportPreferences() { return projectLegacySportPreferences(useValue($preferences)) }
function currentSportPreferences() { return projectLegacySportPreferences($preferences.get()) }

function setPrefs(patch) {
  const current = currentNhlPreferences()
  const next = typeof patch === 'function' ? patch(current) : { ...current, ...patch }
  updateLeaguePreferences('nhl', {
    defaultTeamId: next.defaultTeam, activeTeamId: next.activeTeam, followedTeamIds: next.secondaryTeams, openTeamIds: next.openTeams,
    section: next.section, comparison: next.comparison, showPreseason: next.showPreseason, tradeRange: next.tradeRange,
    includeAffiliate: next.includeAhl, newsSources: next.newsSources, customNewsSources: next.customNewsSources
  })
  if (Boolean(next.dense) !== $preferences.get().dense) commitPreferencesV2({ ...$preferences.get(), dense: Boolean(next.dense) })
}

function openTeam(abbr) {
  if (!TEAM_CODES.has(abbr)) return
  updateLeaguePreferences('nhl', current => ({ ...current, activeTeamId: abbr, openTeamIds: abbr === current.defaultTeamId ? current.openTeamIds : [...new Set([...current.openTeamIds, abbr])] }))
}

function closeTeam(abbr) {
  const current = $preferences.get().leagues.nhl
  if (abbr === current.defaultTeamId) return
  const openTeamIds = current.openTeamIds.filter(code => code !== abbr)
  updateLeaguePreferences('nhl', { openTeamIds, activeTeamId: current.activeTeamId === abbr ? current.defaultTeamId : current.activeTeamId })
}

function local(value) {
  if (value == null) return ''
  if (typeof value === 'string' || typeof value === 'number') return String(value)
  return value.default || value.en || Object.values(value)[0] || ''
}

function teamLogo(abbr) {
  return `https://assets.nhle.com/logos/nhl/svg/${abbr}_light.svg`
}

function record(row) {
  return row ? `${row.wins ?? 0}-${row.losses ?? 0}-${row.otLosses ?? row.overtimeLosses ?? 0}` : '—'
}

function standingsTeam(row) {
  return local(row?.teamAbbrev) || row?.teamAbbrev || ''
}

function gameIsLive(game) {
  return game?.status?.active === true
}

function gameIsFinal(game) {
  return game?.status?.final === true
}

function gameHasTeam(game, abbr) {
  return game?.competitors?.some(competitor => competitor.teamId === `nhl:${abbr}`) === true
}

function gameOpponent(game, abbr) {
  const competitor = game?.competitors?.find(item => item.teamId !== `nhl:${abbr}`)
  return competitor ? { abbrev: competitor.team.abbreviation, score: competitor.score, winner: competitor.winner, commonName: competitor.team.name, logo: competitor.team.logo } : null
}

function gameSide(game, abbr) {
  return game?.competitors?.find(item => item.teamId === `nhl:${abbr}`)?.homeAway === 'home' ? 'vs' : '@'
}

function nhlGameUrl(game) {
  const rawLink = game?.gameCenterLink
  if (rawLink != null) {
    if (typeof rawLink !== 'string') return ''
    const link = rawLink.trim()
    if (link) {
      if (link !== rawLink) return ''
      if (/[\\\u0000-\u001f\u007f]/.test(rawLink)) return ''
      if (!/^(?:https:\/\/www\.nhl\.com(?::443)?)?\/gamecenter\/(?:[A-Za-z0-9-]+\/)*\d{10}\/?(?:[?#].*)?$/.test(link)) return ''
      try {
        const target = new URL(link, `${NHL_SITE}/`)
        if (target.origin === NHL_SITE && !target.username && !target.password && /^\/gamecenter\/(?:[A-Za-z0-9-]+\/)*\d{10}\/?$/.test(target.pathname)) return target.toString()
      } catch {}
      return ''
    }
  }
  const rawWeb = game?.links?.web
  if (rawWeb != null) {
    if (typeof rawWeb !== 'string') return ''
    const link = rawWeb.trim()
    if (link !== rawWeb || /[\\\u0000-\u001f\u007f]/.test(rawWeb)) return ''
    try {
      const target = new URL(link)
      if (target.protocol === 'https:' && target.hostname === 'www.espn.com' && !target.username && !target.password && /^\/nhl\/game\/_\/gameId\/\d{9,12}(?:\/[a-z0-9-]+)?\/?$/i.test(target.pathname)) return target.toString()
    } catch {}
    return ''
  }
  const rawId = game?.id
  let id = ''
  if (typeof rawId === 'string') id = rawId.trim()
  else if (typeof rawId === 'number' && Number.isFinite(rawId) && Number.isInteger(rawId)) id = `${rawId}`
  else return ''
  return /^\d{10}$/.test(id) ? `${NHL_SITE}/gamecenter/${encodeURIComponent(id)}` : ''
}

// LIVE SCORE RUNTIME START
const ACTIVE_SCORE_POLL_MS = 30_000
const IDLE_SCORE_POLL_MS = 120_000
const SCORE_STALE_MS = 15_000
const NHL_GAMECENTER_MATCH_TOLERANCE_MS = 10 * 60 * 1000

function sportsScore(value) {
  if (value == null) return ''
  if (typeof value === 'string' || typeof value === 'number') return String(value)
  if (typeof value !== 'object') return ''
  if (typeof value.displayValue === 'string' || typeof value.displayValue === 'number') return String(value.displayValue)
  if (typeof value.value === 'string' || typeof value.value === 'number') return String(value.value)
  return ''
}

function safePublicHttpsUrl(value) {
  if (typeof value !== 'string' || value !== value.trim() || !value) return ''
  try {
    const url = new URL(value)
    const host = url.hostname.toLowerCase()
    if (url.protocol !== 'https:' || url.username || url.password || !host || host === 'localhost' || host.endsWith('.local') || host.endsWith('.pvt')) return ''
    if (/^(?:127\.|10\.|0\.|169\.254\.|192\.168\.|172\.(?:1[6-9]|2\d|3[01])\.)/.test(host) || host === '::1') return ''
    return url.toString()
  } catch {
    return ''
  }
}

function espnEventStatuses(event) {
  return [event?.status, event?.competitions?.[0]?.status].filter(status => status && typeof status === 'object')
}

function statusText(status) {
  const type = status?.type || {}
  return [type.name, type.description, type.detail, type.shortDetail, status.displayClock].filter(value => typeof value === 'string').join(' ').toLowerCase()
}

function sportStatusBadge(leagueId, phase, status) {
  const type = status?.type || {}
  const text = statusText(status)
  const period = Number(status?.period || 0)
  const clock = typeof status?.displayClock === 'string' ? status.displayClock.trim() : ''
  if (phase === 'canceled') return 'CANCELED'
  if (phase === 'postponed') return 'PPD'
  if (phase === 'suspended') return 'SUSP'
  if (phase === 'delayed') return 'DELAY'
  if (phase === 'scheduled') return 'UPCOMING'
  if (leagueId === 'nhl') {
    const shootout = /shootout|\bso\b/.test(text)
    const overtime = Math.max(0, period - 3)
    if (phase === 'final') return shootout ? 'FINAL/SO' : overtime > 0 ? `FINAL/${overtime > 1 ? overtime : ''}OT` : 'FINAL'
    if (phase === 'break') return 'INT'
    if (shootout) return 'SO'
    if (overtime > 0) return `${overtime > 1 ? overtime : ''}OT`
    return period > 0 ? `P${period}` : 'LIVE'
  }
  if (leagueId === 'nfl' || leagueId === 'nba') {
    const regulation = 4
    const overtime = Math.max(0, period - regulation)
    if (phase === 'final') return overtime ? `FINAL/${overtime > 1 ? overtime : ''}OT` : 'FINAL'
    if (phase === 'break') return 'HALF'
    if (overtime) return `${overtime > 1 ? overtime : ''}OT`
    return period > 0 ? `Q${period}` : 'LIVE'
  }
  if (leagueId === 'mlb') {
    if (phase === 'final') return period > 9 ? `FINAL/${period}` : 'FINAL'
    if (phase === 'break') return /^mid/.test(text) ? `MID ${period || ''}`.trim() : /^end/.test(text) ? `END ${period || ''}`.trim() : 'BREAK'
    const half = /\bbottom\b|\bbot\b/.test(text) ? 'BOT' : /\btop\b/.test(text) ? 'TOP' : ''
    return half && period ? `${half} ${period}` : period ? `IN ${period}` : 'LIVE'
  }
  if (leagueId === 'mls') {
    const penalties = /penalt|\bpens?\b/.test(text)
    const extra = /extra time|\bet\b/.test(text) || period >= 3
    if (phase === 'final') return penalties ? 'FT/PENS' : extra ? 'FT/ET' : 'FT'
    if (phase === 'break') return 'HALF'
    if (penalties) return 'PENS'
    if (clock && /['+]/.test(clock)) return clock
    if (extra) return 'ET'
    return clock || 'LIVE'
  }
  return phase === 'final' ? 'FINAL' : clock || type.shortDetail || 'LIVE'
}

function normalizeEspnEventStatus(event, leagueId) {
  const statuses = espnEventStatuses(event)
  const anyStatus = pattern => statuses.some(status => pattern.test(statusText(status)))
  const canceled = anyStatus(/cancel(?:ed|led)|status_canceled/)
  const postponed = anyStatus(/postpon|status_postponed|\bppd\b/)
  const suspended = anyStatus(/suspend|status_suspended/)
  const delayed = anyStatus(/delay|status_delayed/)
  const final = !canceled && !postponed && !suspended && !delayed && statuses.some(status => status?.type?.completed === true && /status_final|\bfinal\b|full time/.test(statusText(status)))
  const breakState = !final && anyStatus(/halftime|intermission|end of .*period|^mid |^end |status_halftime|status_end_period/)
  const live = !final && !breakState && statuses.some(status => status?.type?.state === 'in' || /in_progress|status_in|live|overtime|shootout|top |bottom |\bbot |extra time|penalt/.test(statusText(status)))
  const phase = canceled ? 'canceled' : postponed ? 'postponed' : suspended ? 'suspended' : delayed ? 'delayed' : final ? 'final' : breakState ? 'break' : live ? 'live' : 'scheduled'
  const phasePattern = phase === 'canceled' ? /cancel(?:ed|led)|status_canceled/
    : phase === 'postponed' ? /postpon|status_postponed|\bppd\b/
      : phase === 'suspended' ? /suspend|status_suspended/
        : phase === 'delayed' ? /delay|status_delayed/
          : phase === 'final' ? /status_final|\bfinal\b|full time/
            : phase === 'break' ? /halftime|intermission|end of .*period|^mid |^end |status_halftime|status_end_period/
              : null
  const status = phasePattern ? statuses.find(candidate => phasePattern.test(statusText(candidate))) || statuses[0] || {} : statuses[0] || {}
  const type = status?.type || {}
  const badge = sportStatusBadge(leagueId, phase, status)
  const liveClock = ['live', 'break', 'delayed', 'suspended'].includes(phase) ? status.displayClock : ''
  const sourceDetail = [liveClock, type.shortDetail || type.detail].filter(value => typeof value === 'string' && value.trim()).join(' · ')
  const detail = sourceDetail || badge
  const active = phase === 'live' || phase === 'break' || phase === 'delayed' && type.state === 'in'
  return { phase, status: { badge, detail, accessible: `${badge}: ${detail}`, active, final: phase === 'final' } }
}

function sportsEventId(leagueId, event) {
  const raw = event?.id
  const value = typeof raw === 'string' ? raw.trim() : ''
  return value && /^[A-Za-z0-9_-]+$/.test(value) ? `${leagueId}:${value}` : ''
}

function normalizeEspnCompetitor(leagueId, competitor) {
  const providerId = competitor?.team?.id
  const providerAbbr = competitor?.team?.abbreviation || competitor?.team?.abbr
  const team = providerCanonicalTeam(leagueId, providerId, 'espn') || providerCanonicalTeam(leagueId, providerAbbr, 'espn')
  if (!team) return null
  return {
    teamId: team.id,
    providerTeamId: team.providerIds.espn,
    homeAway: competitor?.homeAway === 'home' ? 'home' : competitor?.homeAway === 'away' ? 'away' : '',
    score: sportsScore(competitor?.score),
    winner: competitor?.winner === true,
    team: { id: team.providerIds.espn, abbreviation: team.abbr, displayName: team.name, name: team.short, location: team.location, logo: safePublicHttpsUrl(competitor?.team?.logo) || team.logo }
  }
}

function normalizeEspnEvent(leagueId, event) {
  if (!leagueAdapter(leagueId)) return null
  const id = sportsEventId(leagueId, event)
  if (!id) return null
  const competition = event?.competitions?.[0] || {}
  const competitors = (competition.competitors || []).map(item => normalizeEspnCompetitor(leagueId, item)).filter(Boolean)
  const normalizedStatus = normalizeEspnEventStatus(event, leagueId)
  const linkCandidates = [...(event?.links || []), ...(competition?.links || [])]
  const web = linkCandidates
    .filter(link => /gamecast|summary/i.test(Array.isArray(link?.rel) ? link.rel.join(' ') : ''))
    .map(link => safePublicHttpsUrl(link?.href))
    .find(url => {
      if (!url) return false
      const host = new URL(url).hostname.toLowerCase()
      return host === 'espn.com' || host.endsWith('.espn.com')
    }) || ''
  const date = typeof event?.date === 'string' && Number.isFinite(Date.parse(event.date)) ? event.date : ''
  const venue = competition?.venue?.fullName || event?.venue?.fullName || ''
  const normalized = {
    id,
    leagueId,
    providerIds: { espn: id.slice(leagueId.length + 1) },
    date,
    name: typeof event?.name === 'string' ? event.name : '',
    seasonType: Number(event?.seasonType?.id ?? event?.season?.type ?? 0) || 0,
    venue,
    links: { web },
    competitors,
    phase: normalizedStatus.phase,
    status: normalizedStatus.status
  }
  if (leagueId === 'nhl') {
    const side = homeAway => competitors.find(item => item.homeAway === homeAway)
    const asNhl = item => item ? { abbrev: item.team.abbreviation, score: item.score, winner: item.winner, logo: item.team.logo, commonName: item.team.name } : {}
    normalized.awayTeam = asNhl(side('away'))
    normalized.homeTeam = asNhl(side('home'))
    normalized.startTimeUTC = date
    normalized.gameDate = date.slice(0, 10)
    normalized.gameType = normalized.seasonType
    normalized.tvBroadcasts = []
  }
  return normalized
}

function normalizeEspnPayload(leagueId, payload) {
  const events = (Array.isArray(payload?.events) ? payload.events : []).map(event => normalizeEspnEvent(leagueId, event)).filter(Boolean)
  const unique = [...new Map(events.map(event => [event.id, event])).values()].sort((a, b) => Date.parse(a.date || 0) - Date.parse(b.date || 0) || a.id.localeCompare(b.id))
  return { ...(payload && typeof payload === 'object' ? payload : {}), events: unique, games: unique }
}

function normalizeEspnScoreboard(leagueId, payload) { return normalizeEspnPayload(leagueId, payload) }
function normalizeEspnSchedule(leagueId, payload) { return normalizeEspnPayload(leagueId, payload) }

function scoreboardHasActiveEvent(data) {
  return (data?.events || data?.games || []).some(event => event?.phase === 'live' || event?.phase === 'break' || event?.phase === 'delayed' && event?.status?.active === true)
}

function scorePollInterval(data) { return scoreboardHasActiveEvent(data) ? ACTIVE_SCORE_POLL_MS : IDLE_SCORE_POLL_MS }

function liveScoreQueryOptions() {
  return {
    staleTime: SCORE_STALE_MS,
    refetchInterval: query => scorePollInterval(query?.state?.data),
    refetchIntervalInBackground: false,
    refetchOnWindowFocus: 'always',
    refetchOnReconnect: 'always',
    retry: (failureCount, error) => {
      const status = Number(error?.status || 0)
      if (status >= 400 && status < 500) return false
      return failureCount < 2
    }
  }
}

function selectedCanonicalTeamId(eventList, selectedTeamId) {
  const leagueId = eventList.find(event => event?.leagueId)?.leagueId
  if (!leagueId) return ''
  const team = canonicalTeam(leagueId, selectedTeamId) || providerCanonicalTeam(leagueId, selectedTeamId, 'espn')
  return team?.id || ''
}

function eventHasCanonicalTeam(event, teamId) { return event?.competitors?.some(competitor => competitor.teamId === teamId) === true }

function mergeCanonicalCompetitors(schedule = [], scoreboard = []) {
  const scoreByTeam = new Map(scoreboard.map(item => [item.teamId, item]))
  const scheduleByTeam = new Map(schedule.map(item => [item.teamId, item]))
  const ids = [...new Set([...scheduleByTeam.keys(), ...scoreByTeam.keys()])]
  return ids.map(teamId => ({ ...(scheduleByTeam.get(teamId) || {}), ...(scoreByTeam.get(teamId) || {}) }))
}

function reconcileEventsById(scheduleEvents, scoreboardEvents, selectedTeamId) {
  const schedule = (Array.isArray(scheduleEvents) ? scheduleEvents : []).filter(event => event?.id && event?.leagueId)
  const scoreboard = (Array.isArray(scoreboardEvents) ? scoreboardEvents : []).filter(event => event?.id && event?.leagueId)
  const selected = selectedCanonicalTeamId([...schedule, ...scoreboard], selectedTeamId)
  if (!selected) return []
  // Team schedule endpoints are already scoped by the selected provider team. Preserve
  // those authoritative rows even when a provider omits/mangles competitor identity;
  // only the league-wide scoreboard needs an explicit selected-team filter.
  const scheduleMap = new Map(schedule.map(event => [event.id, event]))
  const scoreMap = new Map(scoreboard.filter(event => eventHasCanonicalTeam(event, selected)).map(event => [event.id, event]))
  const ids = [...new Set([...scheduleMap.keys(), ...scoreMap.keys()])]
  return ids.map(id => {
    const scheduled = scheduleMap.get(id)
    const scored = scoreMap.get(id)
    if (!scheduled) return scored
    if (!scored) return scheduled
    const merged = { ...scheduled, ...scored, venue: scheduled.venue || scored.venue, seasonType: scheduled.seasonType || scored.seasonType, competitors: mergeCanonicalCompetitors(scheduled.competitors, scored.competitors) }
    if (merged.leagueId === 'nhl') {
      const side = homeAway => merged.competitors.find(item => item.homeAway === homeAway)
      merged.awayTeam = side('away') ? { abbrev: side('away').team.abbreviation, score: side('away').score, winner: side('away').winner, logo: side('away').team.logo, commonName: side('away').team.name } : {}
      merged.homeTeam = side('home') ? { abbrev: side('home').team.abbreviation, score: side('home').score, winner: side('home').winner, logo: side('home').team.logo, commonName: side('home').team.name } : {}
    }
    return merged
  }).filter(Boolean).sort((a, b) => Date.parse(a.date || 0) - Date.parse(b.date || 0) || a.id.localeCompare(b.id))
}

function enrichNhlEventsWithOfficialSchedule(events, officialSchedule) {
  const officialGames = Array.isArray(officialSchedule?.games) ? officialSchedule.games : []
  return (events || []).map(event => {
    const away = event.competitors?.find(item => item.homeAway === 'away')?.team?.abbreviation
    const home = event.competitors?.find(item => item.homeAway === 'home')?.team?.abbreviation
    const start = Date.parse(event.date || '')
    if (!away || !home || !Number.isFinite(start)) return event
    const matches = officialGames.filter(game => game?.awayTeam?.abbrev === away && game?.homeTeam?.abbrev === home && Math.abs(Date.parse(game?.startTimeUTC || '') - start) <= NHL_GAMECENTER_MATCH_TOLERANCE_MS && nhlGameUrl(game))
    return matches.length === 1 ? { ...event, officialNhlGameId: String(matches[0].id), gameCenterLink: matches[0].gameCenterLink || '', nhlGame: matches[0] } : event
  })
}
// LIVE SCORE RUNTIME END

function formatDate(value, options = {}) {
  if (!value) return 'TBD'
  const dateOnly = typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value)
  const date = new Date(dateOnly ? `${value}T00:00:00Z` : value)
  if (Number.isNaN(date.getTime())) return value
  return new Intl.DateTimeFormat(undefined, dateOnly ? { ...options, timeZone: 'UTC' } : options).format(date)
}

function fromNow(value) {
  const timestamp = typeof value === 'number' ? value : new Date(value).getTime()
  return Number.isFinite(timestamp) ? relativeTime(timestamp) : ''
}

function gameTime(game) {
  if (game?.status?.detail) return game.status.detail
  return formatDate(game?.startTimeUTC || game?.date, { hour: 'numeric', minute: '2-digit' })
}

function gameResult(game, abbr) {
  if (!gameIsFinal(game)) return ''
  const own = game?.competitors?.find(item => item.teamId === `nhl:${abbr}`)
  const opponent = game?.competitors?.find(item => item.teamId !== `nhl:${abbr}`)
  if (own?.score === '' || opponent?.score === '' || own?.score == null || opponent?.score == null) return game.status.badge
  return `${Number(own.score) > Number(opponent.score) ? 'W' : 'L'} ${own.score}–${opponent.score}`
}

function storyImage(story) {
  return story?.image || story?.thumbnail?.thumbnailUrl || ''
}

function storyUrl(story) {
  return story?.url || (story?.slug ? `${NHL_SITE}/news/${story.slug}` : NHL_SITE)
}

function storySource(story) {
  return story?.source || 'NHL.com'
}

function storyMatchesTeam(story, abbr) {
  if (!TEAM_BY_ABBR[abbr]) return false
  const tagged = (story?.tags || []).some(tag => tag?.extraData?.abbreviation === abbr || tag?.abbreviation === abbr)
  if (tagged && story?.source === 'NHL.com') return true
  const headline = `${story?.title || ''} ${story?.headline || ''}`.toLowerCase()
  return (TEAM_NEWS_ALIASES[abbr] || []).some(alias => headline.includes(alias))
}

function storyMatchesAffiliate(story, abbr) {
  const affiliate = AHL_AFFILIATES[abbr]
  if (!affiliate) return false
  const haystack = `${story?.title || ''} ${story?.headline || ''} ${story?.summary || ''}`.toLowerCase()
  const fullName = affiliate.name.toLowerCase()
  if (haystack.includes(fullName)) return true
  const nickname = fullName.split(/\s+/).at(-1)
  return story?.source === 'TheAHL.com' && nickname.length > 4 && haystack.includes(nickname)
}

function storyMatchesAhlTrade(story, abbr) {
  if (story?.source !== 'TheAHL.com') return false
  const haystack = `${story?.title || ''} ${story?.headline || ''} ${story?.summary || ''}`.toLowerCase()
  const nhlMatch = (TEAM_NEWS_ALIASES[abbr] || []).some(alias => haystack.includes(alias))
  const affiliate = AHL_AFFILIATES[abbr]
  if (!affiliate) return nhlMatch
  const affiliateName = affiliate.name.toLowerCase()
  const nickname = affiliateName.split(/\s+/).at(-1)
  return nhlMatch || haystack.includes(affiliateName) || (nickname.length > 4 && haystack.includes(nickname))
}

function storyIsTradeRelated(story) {
  const tags = (story?.tags || []).map(tag => `${tag?.slug || ''} ${tag?.title || ''}`).join(' ')
  const text = `${story?.title || ''} ${story?.headline || ''} ${story?.summary || ''} ${tags}`
  return /\b(trade|traded|trades|trading|acquire|acquired|acquisition|deal|dealt)\b/i.test(text)
}

function storyIsCompletedTrade(story) {
  const headline = `${story?.headline || story?.title || ''}`
  const text = `${headline} ${story?.summary || ''}`
  if (/\?/.test(headline)) return false
  if (/\btrade grades?\b|\bgrades?\s+(?:for|of)\b[\s\S]{0,100}\btrade\b/i.test(headline)) return false
  if (/\b(?:how|why|what)\b[\s\S]*\btrad(?:e|es|ed|ing)\b/i.test(headline) || /\b(?:\d+|one|two|three|four|five|six|seven|eight|nine|ten)\s+reasons?\b[\s\S]*\btrad(?:e|es|ed|ing)\b/i.test(headline)) return false
  if (/\btrad(?:e|es|ed|ing)\b[\s\S]{0,160}(?:[:,;]|[—–-])\s*(?:how|why|what)\b/i.test(headline)) return false
  if (/\b(trade tracker|trade buzz|rumou?rs?|could be traded|expected to be traded|not traded|if traded|trade bait|trade deadline|after trade|reacts? to trade|views? .* after trade|ignoring trade|analysis)\b/i.test(headline)) return false
  if (/\b(?:unlikely|likely|expected|set|poised)\s+to\s+(?:be|get)\s+traded\b/i.test(headline)) return false
  if (/\b(?:(?:is|are|was|were|has|have|had|do|does|did|will|would|could|should|may|might|must|can)(?:n['’]t|\s+(?:not|never))|won['’]t|can['’]t)\s+(?:(?:reportedly|possibly|potentially|likely|ever|still|also|yet)\s+)*(?:(?:going\s+to\s+)?trade\b|(?:going\s+to\s+)?(?:be(?:ing)?|been|get(?:ting)?|have\s+been)\s+traded\b)/i.test(headline)) return false
  if (/\b(?:should|could|would|might|may|must|can|will)\b\s+(?:(?:reportedly|possibly|potentially|still|also|yet)\s+)*(?:trade\b|(?:be|get|have\s+been)\s+traded\b)/i.test(headline)) return false
  if (/\b(?:should|could|would|might|may|must|can|will)\b\s+(?:(?:reportedly|possibly|potentially|still|also|yet)\s+)*(?:(?:the|an?|this|that)\s+)?(?:[\p{L}.'’:-]+\s+){1,4}(?:be|get|have\s+been)\s+traded\b/iu.test(headline)) return false
  if (/\btraded to\b|\btraded by\b|\btraded from\b|\btrades?\s+.+\s+to\b/i.test(headline)) return true
  if (story?.source !== 'TheAHL.com') return false
  return /\b(?:has|have)\s+acquired\b[\s\S]{0,700}\bin exchange for\b/i.test(text) ||
    /\bcomplete(?:d)?\s+(?:a\s+)?trade\b/i.test(headline) ||
    /\bhad been traded to\b/i.test(text)
}

function openExternal(url) {
  if (!url) return
  haptic('tap')
  window.open(url, '_blank', 'noopener,noreferrer')
}

async function copyLink(url, label = 'Link') {
  if (!url) return
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(url)
      host.notify({ kind: 'success', message: `${label} copied to clipboard` })
      return
    }
  } catch { /* fall through to notify-only */ }
  host.notify({ kind: 'info', message: url })
}

function useDialogFocusReturn() {
  const [returnTarget, setReturnTarget] = useState(null)
  return {
    remember() {
      const active = document.activeElement
      setReturnTarget(active instanceof HTMLElement ? active : null)
    },
    restore() {
      const target = returnTarget
      window.requestAnimationFrame(() => {
        if (target?.isConnected && typeof target.focus === 'function') target.focus()
      })
    }
  }
}

async function fetchJson(url) {
  const controller = new AbortController()
  const timer = window.setTimeout(() => controller.abort(), 15000)
  try {
    const response = await fetch(url, {
      headers: { Accept: 'application/json' },
      signal: controller.signal
    })
    if (!response.ok) throw new Error(`Data request failed (${response.status})`)
    return await response.json()
  } finally {
    window.clearTimeout(timer)
  }
}

async function fetchText(url) {
  const controller = new AbortController()
  const timer = window.setTimeout(() => controller.abort(), 15000)
  try {
    const response = await fetch(url, { signal: controller.signal })
    return await readFeedResponse(response)
  } finally {
    window.clearTimeout(timer)
  }
}

function fetchJsonp(url, callbackParam = 'callback') {
  return new Promise((resolve, reject) => {
    const callback = `__nhlCenterJsonp_${Date.now()}_${Math.random().toString(36).slice(2)}`
    const script = document.createElement('script')
    const target = new URL(url)
    target.searchParams.set(callbackParam, callback)
    const cleanup = () => {
      window.clearTimeout(timer)
      script.remove()
      try { delete window[callback] } catch { window[callback] = undefined }
    }
    const timer = window.setTimeout(() => { cleanup(); reject(new Error('AHL data request timed out')) }, 15000)
    window[callback] = data => { cleanup(); resolve(data) }
    script.onerror = () => { cleanup(); reject(new Error('AHL data request failed')) }
    script.src = target.toString()
    document.head.appendChild(script)
  })
}

function cleanText(value) {
  if (!value) return ''
  const document = new DOMParser().parseFromString(String(value), 'text/html')
  return (document.body?.textContent || '').replace(/\s+/g, ' ').trim()
}

function parseFeed(xml, source) {
  const document = new DOMParser().parseFromString(xml, 'application/xml')
  if (document.querySelector('parsererror')) throw new Error(`${source} returned invalid RSS/Atom`)
  return [...document.querySelectorAll('item, entry')].map((item, index) => {
    const children = [...item.children]
    const node = name => children.find(child => child.nodeName.toLowerCase() === name)
    const text = name => (node(name)?.textContent || '').trim()
    const imageNode = children.find(child => {
      const name = child.nodeName.toLowerCase()
      return ['enclosure', 'media:content', 'media:thumbnail'].includes(name) && child.getAttribute('url')
    })
    const linkNode = node('link')
    const title = cleanText(text('title'))
    const url = (linkNode?.getAttribute('href') || linkNode?.textContent || '').trim()
    return {
      _entityId: `${source}-${url || index}`,
      slug: `${source}-${index}`,
      source,
      title,
      headline: title,
      summary: cleanText(text('description') || text('summary') || text('content')),
      contentDate: text('pubdate') || text('dc:date') || text('published') || text('updated'),
      url,
      image: imageNode?.getAttribute('url') || '',
      tags: []
    }
  }).filter(story => story.title && story.url)
}

async function readFeedResponse(response) {
  const body = await response.text()
  if (response.ok) return body
  let detail = ''
  if (/json/i.test(response.headers?.get?.('content-type') || '')) {
    try {
      const payload = JSON.parse(body)
      detail = payload?.error?.message || payload?.message || ''
    } catch {}
  }
  throw new Error(String(detail || `Feed request failed (${response.status})`).slice(0, 240))
}

function newsSourceFailure(error) {
  const message = String(error?.message || error || 'Feed verification failed').trim()
  if (/failed to fetch|networkerror|load failed/i.test(message)) {
    return 'The renderer could not reach this feed. The server may block cross-origin (CORS) requests.'
  }
  if (/abort/i.test(message)) return 'The feed did not respond within 15 seconds.'
  return message.slice(0, 240)
}

async function inspectNewsSource({ name, team, url }, loader = fetchText, parser = parseFeed, matcher = storyMatchesTeam) {
  try {
    const stories = parser(await loader(url), name)
    if (!stories.length) throw new Error('The feed returned no usable articles with titles and links.')
    const matches = team ? stories.filter(story => matcher(story, team)).length : stories.length
    return { ok: true, matches, stories, total: stories.length }
  } catch (error) {
    return { ok: false, error: newsSourceFailure(error), matches: 0, stories: [], total: 0 }
  }
}

function normalizeNhlStories(data) {
  return (data?.items || []).map(story => ({
    ...story,
    source: 'NHL.com',
    url: story.slug ? `${NHL_SITE}/news/${story.slug}` : NHL_SITE,
    image: story?.thumbnail?.thumbnailUrl || ''
  }))
}

function normalizeEspnStories(data) {
  return (data?.articles || []).map(story => {
    const teamTags = (story.categories || []).filter(category => category.type === 'team').map(category => ({
      abbreviation: ({ SJ: 'SJS', TB: 'TBL', WSH: 'WSH', MON: 'MTL' })[category.team?.abbreviation] || category.team?.abbreviation
    }))
    return {
      _entityId: `ESPN-${story.id}`,
      slug: `espn-${story.id}`,
      source: 'ESPN',
      title: story.headline,
      headline: story.headline,
      summary: story.description || '',
      contentDate: story.published || story.lastModified,
      url: story.links?.web?.href || 'https://www.espn.com/nhl/',
      image: story.images?.find(image => image.type === 'header')?.url || story.images?.[0]?.url || '',
      tags: teamTags
    }
  }).filter(story => story.title && story.url)
}

function normalizeAhlStories(posts) {
  return (posts || []).map(post => ({
    _entityId: `AHL-${post.id}`,
    slug: `ahl-${post.slug || post.id}`,
    source: 'TheAHL.com',
    title: cleanText(post.title?.rendered),
    headline: cleanText(post.title?.rendered),
    summary: cleanText(post.excerpt?.rendered || post.content?.rendered).slice(0, 900),
    contentDate: post.date_gmt ? `${post.date_gmt}Z` : post.date,
    url: post.link || 'https://theahl.com/news',
    image: post.jetpack_featured_media_url || post._embedded?.['wp:featuredmedia']?.[0]?.source_url || '',
    tags: [],
    league: 'AHL'
  })).filter(story => story.title && story.url)
}

async function fetchAhlNews() {
  return normalizeAhlStories(await fetchJsonp('https://theahl.com/wp-json/wp/v2/posts?per_page=50&_embed=1', '_jsonp'))
}

async function fetchAggregatedNews(sourceState, customSources, includeAhl = false) {
  const jobs = []
  const add = (id, name, promise) => jobs.push({ id, name, promise })
  if (sourceState.nhl !== false) add('nhl', 'NHL.com', fetchJson(`${NEWS_API}?context.slug=nhl&context.type=league&$skip=0&$limit=50`).then(normalizeNhlStories))
  if (sourceState.espn !== false) add('espn', 'ESPN', fetchJson('https://site.api.espn.com/apis/site/v2/sports/hockey/nhl/news?limit=40').then(normalizeEspnStories))
  if (sourceState.cbs !== false) add('cbs', 'CBS Sports', fetchText('https://www.cbssports.com/rss/headlines/nhl/').then(xml => parseFeed(xml, 'CBS Sports')))
  if (sourceState.thn !== false) add('thn', 'The Hockey News', fetchText('https://thehockeynews.com/.rss/full/').then(xml => parseFeed(xml, 'The Hockey News')))
  if (includeAhl) add('ahl', 'TheAHL.com', fetchAhlNews())
  for (const source of customSources) {
    if (sourceState[source.id] !== false) add(source.id, source.name, fetchText(source.url).then(xml => parseFeed(xml, source.name)))
  }
  const results = await Promise.allSettled(jobs.map(job => job.promise))
  const stories = results.flatMap(result => result.status === 'fulfilled' ? result.value : [])
  const failedSources = results.flatMap((result, index) => result.status === 'rejected' ? [jobs[index].id] : [])
  const sourceErrors = Object.fromEntries(results.flatMap((result, index) => result.status === 'rejected' ? [[jobs[index].id, newsSourceFailure(result.reason)]] : []))
  const sourceCounts = Object.fromEntries(results.map((result, index) => [jobs[index].id, result.status === 'fulfilled' ? result.value.length : 0]))
  const deduped = new Map()
  for (const story of stories) {
    const key = (story.headline || story.title || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim()
    if (!deduped.has(key)) deduped.set(key, story)
  }
  const items = [...deduped.values()].sort((a, b) => new Date(b.contentDate || 0) - new Date(a.contentDate || 0))
  return { items, sources: jobs.map(job => job.name), failedSources, sourceCounts, sourceErrors }
}

async function fetchAhlTransactions() {
  return { items: [] }
}

async function fetchTradeArchive(rangeId) {
  const range = TRADE_RANGES.find(item => item.id === rangeId) || TRADE_RANGES[2]
  const cutoff = range.days == null ? null : Date.now() - range.days * 24 * 60 * 60 * 1000
  const items = []
  const maxPages = range.id === 'all' ? 16 : range.id === '6mo' ? 4 : 2
  for (let page = 0; page < maxPages; page += 1) {
    const data = await fetchJson(`${NEWS_API}?context.slug=nhl&tags.slug=trade&$skip=${page * 100}&$limit=100`)
    const batch = normalizeNhlStories(data)
    items.push(...batch)
    if (batch.length < 100) break
    const oldest = new Date(batch[batch.length - 1]?.contentDate || 0).getTime()
    if (cutoff && oldest < cutoff) break
  }
  const filtered = items.filter(storyIsCompletedTrade).filter(story => !cutoff || new Date(story.contentDate || 0).getTime() >= cutoff)
  return {
    items: [...new Map(filtered.map(story => [story._entityId || story.slug, story])).values()],
    archiveStart: '2016-02-08',
    range: range.id
  }
}

async function fetchDraftOutcome(year, overall) {
  const expression = encodeURIComponent(`draftYear=${year} and draftOverall=${overall}`)
  const endpoint = report => `https://api.nhle.com/stats/rest/en/${report}/bios?isAggregate=false&isGame=false&start=0&limit=2&cayenneExp=${expression}`
  const results = await Promise.allSettled([fetchJson(endpoint('skater')), fetchJson(endpoint('goalie'))])
  const fulfilled = results.filter(result => result.status === 'fulfilled')
  const player = fulfilled.flatMap(result => result.value?.data || [])[0]
  if (!fulfilled.length || (!player && fulfilled.length !== results.length)) throw new Error('Draft outcome sources unavailable')
  if (!player) return null
  return { name: player.skaterFullName || player.goalieFullName || `${player.firstName || ''} ${player.lastName || ''}`.trim(), playerId: player.playerId }
}

function normalizeEspnNhlStandings(data) {
  const groups = []
  const walk = node => {
    const entries = Array.isArray(node?.standings?.entries) ? node.standings.entries : []
    if (entries.length) groups.push(entries)
    for (const child of node?.children || []) walk(child)
  }
  walk(data)
  const unique = new Map()
  for (const entries of groups) {
    for (const [index, entry] of entries.entries()) {
      const abbr = String(entry?.team?.abbreviation || '').trim().toUpperCase()
      if (!abbr || unique.has(abbr)) continue
      const stats = new Map((entry.stats || []).map(stat => [stat.name, stat]))
      const number = (...names) => {
        for (const name of names) {
          const value = Number(stats.get(name)?.value)
          if (Number.isFinite(value)) return value
        }
        return 0
      }
      const display = (...names) => names.map(name => stats.get(name)?.displayValue).find(value => typeof value === 'string') || ''
      const lastTen = display('Last Ten Games').match(/(\d+)\s*-\s*(\d+)\s*-\s*(\d+)/)
      const streak = display('streak').match(/^([A-Z]+)\s*(\d+)/i)
      const gamesPlayed = number('gamesPlayed')
      const points = number('points')
      unique.set(abbr, {
        teamAbbrev: abbr,
        wins: number('wins'),
        losses: number('losses'),
        otLosses: number('overtimeLosses', 'otLosses'),
        points,
        goalFor: number('pointsFor'),
        goalAgainst: number('pointsAgainst'),
        goalDifferential: number('pointsDiff', 'pointDifferential'),
        l10Wins: Number(lastTen?.[1] || 0),
        l10Losses: Number(lastTen?.[2] || 0),
        l10OtLosses: Number(lastTen?.[3] || 0),
        streakCode: streak?.[1]?.toUpperCase() || '',
        streakCount: Number(streak?.[2] || 0),
        pointPctg: gamesPlayed > 0 ? points / (gamesPlayed * 2) : 0,
        leagueSequence: 0,
        divisionSequence: 0
      })
    }
  }
  const standings = [...unique.values()].sort((a, b) => b.points - a.points || b.wins - a.wins || a.teamAbbrev.localeCompare(b.teamAbbrev))
  standings.forEach((row, index) => { row.leagueSequence = index + 1 })
  return { standings, source: 'ESPN renderer-safe NHL standings' }
}

function useStandings() {
  return useQuery({
    queryKey: [ID, 'standings'],
    queryFn: async () => normalizeEspnNhlStandings(await fetchEspn('https://site.api.espn.com/apis/v2/sports/hockey/nhl/standings?region=us&lang=en')),
    refetchInterval: 5 * 60 * 1000,
    staleTime: 2 * 60 * 1000,
    retry: 2
  })
}

function useLeagueScoreboard(leagueId) {
  const adapter = leagueAdapter(leagueId)
  return useQuery({
    queryKey: [ID, 'live-scores', leagueId],
    queryFn: async () => adapter.normalizeScoreboard(await fetchEspn(adapter.scoreboardUrl())),
    ...liveScoreQueryOptions(),
    gcTime: 30 * 60 * 1000
  })
}

function useScores() {
  return useLeagueScoreboard('nhl')
}

function useSchedule(abbr) {
  const adapter = leagueAdapter('nhl')
  return useQuery({
    queryKey: [ID, 'team-schedule', 'nhl', abbr],
    queryFn: async () => {
      const [espnResult, officialResult] = await Promise.allSettled([
        fetchEspn(adapter.scheduleUrl(abbr)),
        fetchJson(`${API}/club-schedule-season/${abbr}/now`)
      ])
      if (espnResult.status === 'rejected') throw espnResult.reason
      const normalized = adapter.normalizeSchedule(espnResult.value)
      const events = enrichNhlEventsWithOfficialSchedule(normalized.events, officialResult.status === 'fulfilled' ? officialResult.value : null)
      return { ...normalized, events, games: events }
    },
    staleTime: 2 * 60 * 1000,
    gcTime: 30 * 60 * 1000,
    refetchOnWindowFocus: 'always',
    refetchOnReconnect: 'always',
    retry: 2
  })
}

function useStats(abbr) {
  return useQuery({
    queryKey: [ID, 'stats', abbr],
    queryFn: () => fetchJson(`${API}/club-stats/${abbr}/now`),
    staleTime: 10 * 60 * 1000,
    retry: 2
  })
}

function usePrivateNhlStats(abbr) {
  const supported = typeof host.fetchPrivateData === 'function'
  return useQuery({
    queryKey: [ID, 'private-stats', abbr],
    queryFn: () => host.fetchPrivateData(`/api/nhl/club-stats/${abbr}`),
    enabled: supported,
    staleTime: 10 * 60 * 1000,
    retry: 2
  })
}

function useRoster(abbr) {
  return useQuery({
    queryKey: [ID, 'roster', abbr],
    queryFn: () => fetchJson(`${API}/roster/${abbr}/current`),
    staleTime: 60 * 60 * 1000,
    retry: 2
  })
}

function useNews() {
  const prefs = useNhlPreferences()
  return useQuery({
    queryKey: [ID, 'news', 'aggregated-v4', prefs.newsSources, prefs.customNewsSources, prefs.includeAhl],
    queryFn: () => fetchAggregatedNews(prefs.newsSources, prefs.customNewsSources, prefs.includeAhl),
    refetchInterval: 5 * 60 * 1000,
    staleTime: 2 * 60 * 1000,
    retry: 1
  })
}

function useAhlTransactions(abbr, enabled = true) {
  const prefs = useNhlPreferences()
  return useQuery({
    enabled,
    queryKey: [ID, 'ahl-transactions', abbr, prefs.tradeRange],
    queryFn: () => fetchAhlTransactions(abbr, prefs.tradeRange),
    staleTime: 10 * 60 * 1000,
    retry: 0
  })
}

function useTrades(enabled = true) {
  const prefs = useNhlPreferences()
  return useQuery({
    enabled,
    queryKey: [ID, 'trades', prefs.tradeRange],
    queryFn: () => fetchTradeArchive(prefs.tradeRange),
    staleTime: 10 * 60 * 1000,
    retry: 1
  })
}

function TeamMark({ abbr, size = 'md' }) {
  return jsx('span', {
    className: cn('nhl-team-mark', `nhl-team-mark-${size}`),
    children: jsx('img', { alt: `${TEAM_BY_ABBR[abbr]?.name || abbr} logo`, loading: 'lazy', src: teamLogo(abbr) })
  })
}

function IconButton({ children, label, onClick, className }) {
  return jsx(Tip, {
    label,
    children: jsx('button', {
      'aria-label': label,
      className: cn('nhl-icon-button', className),
      onClick,
      type: 'button',
      children
    })
  })
}

function LoadingBlock({ className }) {
  return jsx(Skeleton, { className: cn('h-20 w-full rounded-md', className) })
}

function EmptyMessage({ icon: Icon = FileText, title, detail, action }) {
  return jsxs('div', {
    className: 'nhl-empty',
    children: [
      jsx(Icon, { className: 'size-6 text-(--ui-text-quaternary)' }),
      jsx('strong', { children: title }),
      detail ? jsx('span', { children: detail }) : null,
      action || null
    ]
  })
}

function DataError({ onRetry }) {
  return jsx(EmptyMessage, {
    icon: Activity,
    title: 'The sports data feeds are unavailable',
    detail: 'Check your connection, then try again.',
    action: jsx(Button, { onClick: onRetry, size: 'sm', variant: 'outline', children: 'Retry' })
  })
}

function StoryVisual({ story, compact = false }) {
  const [failed, setFailed] = useState(false)
  const image = storyImage(story)
  if (!image || failed) {
    return jsx('div', { className: cn('nhl-story-placeholder', compact && 'is-compact'), children: jsx(FileText, { className: compact ? 'size-4' : 'size-6' }) })
  }
  return jsx('img', {
    alt: '',
    className: compact ? 'nhl-compact-story-image' : undefined,
    loading: 'lazy',
    onError: () => setFailed(true),
    src: image
  })
}

function LiveBadge({ game }) {
  if (game?.status?.active) return jsx('span', { className: 'nhl-live-pill', children: `● ${game.status.badge}` })
  if (game?.status?.final) return jsx(Badge, { variant: 'secondary', children: game.status.badge })
  return jsx(Badge, { variant: 'outline', children: game?.status?.badge || (game.gameType === 1 ? 'PRESEASON' : 'UPCOMING') })
}

function MiniGameCard({ game, focusTeam, compact = false }) {
  const away = game.awayTeam || {}
  const home = game.homeTeam || {}
  const awayScore = typeof away.score === 'number' ? away.score : Number(away.score)
  const homeScore = typeof home.score === 'number' ? home.score : Number(home.score)
  const decided = gameIsFinal(game) && !Number.isNaN(awayScore) && !Number.isNaN(homeScore)
  const awayWin = decided && awayScore > homeScore
  const homeWin = decided && homeScore > awayScore
  return jsxs('button', {
    className: cn('nhl-game-card', compact && 'nhl-game-card-compact', gameIsLive(game) && 'is-live'),
    onClick: () => openExternal(nhlGameUrl(game)),
    type: 'button',
    children: [
      jsxs('div', {
        className: 'nhl-game-meta',
        children: [
          jsx('span', { children: formatDate(game.startTimeUTC || game.gameDate, { month: 'short', day: 'numeric' }) }),
          jsx(LiveBadge, { game })
        ]
      }),
      jsxs('div', {
        className: cn('nhl-score-row', decided && (awayWin ? 'is-winner' : homeWin ? 'is-loser' : '')),
        children: [
          jsx(TeamMark, { abbr: away.abbrev, size: 'sm' }),
          jsx('strong', { className: focusTeam === away.abbrev ? 'text-foreground' : '', children: away.abbrev || 'TBD' }),
          jsx('span', { className: 'nhl-score', children: away.score ?? '—' })
        ]
      }),
      jsxs('div', {
        className: cn('nhl-score-row', decided && (homeWin ? 'is-winner' : awayWin ? 'is-loser' : '')),
        children: [
          jsx(TeamMark, { abbr: home.abbrev, size: 'sm' }),
          jsx('strong', { className: focusTeam === home.abbrev ? 'text-foreground' : '', children: home.abbrev || 'TBD' }),
          jsx('span', { className: 'nhl-score', children: home.score ?? '—' })
        ]
      }),
      jsxs('div', {
        className: 'nhl-game-footer',
        children: [
          jsx('span', { children: gameTime(game) }),
          jsx('span', { children: (game.tvBroadcasts || []).map(item => item.network).slice(0, 2).join(' · ') })
        ]
      })
    ]
  })
}

function TeamTabs({ onSearch }) {
  const prefs = useNhlPreferences()
  const tabs = [prefs.defaultTeam, ...prefs.openTeams.filter(code => code !== prefs.defaultTeam)]
  return jsxs('div', {
    className: 'nhl-tabs-shell',
    children: [
      jsx('div', {
        className: 'nhl-team-tabs',
        children: tabs.map(abbr => {
          const isDefault = abbr === prefs.defaultTeam
          const isSecondary = prefs.secondaryTeams.includes(abbr)
          return jsxs('button', {
            className: cn('nhl-team-tab', prefs.activeTeam === abbr && 'is-active'),
            onClick: () => setPrefs({ activeTeam: abbr }),
            type: 'button',
            children: [
              jsx(TeamMark, { abbr, size: 'xs' }),
              jsx('span', { children: abbr }),
              isDefault
                ? jsx(BookmarkFilled, { className: 'size-3 text-(--ui-accent)' })
                : isSecondary
                  ? jsx(Bookmark, { className: 'size-3 text-(--ui-text-quaternary)' })
                  : null,
              !isDefault
                ? jsx('span', {
                    className: 'nhl-tab-close',
                    onClick: event => {
                      event.stopPropagation()
                      closeTeam(abbr)
                    },
                    role: 'button',
                    children: jsx(X, { className: 'size-3' })
                  })
                : null
            ]
          }, abbr)
        })
      }),
      jsx(IconButton, {
        label: 'Open another team',
        onClick: onSearch,
        children: jsx(Plus, { className: 'size-3.5' })
      })
    ]
  })
}

function TeamPickerDialog({ open, onOpenChange, title = 'Open a team' }) {
  const prefs = useNhlPreferences()
  const [search, setSearch] = useState('')
  const results = useMemo(() => {
    const query = search.trim().toLowerCase()
    return TEAMS.filter(team => !query || team.name.toLowerCase().includes(query) || team.abbr.toLowerCase().includes(query))
  }, [search])
  return jsx(Dialog, {
    open,
    onOpenChange,
    children: jsx(DialogContent, {
      className: 'max-w-xl p-0',
      children: jsxs('div', {
        className: 'nhl-picker',
        children: [
          jsxs(DialogHeader, {
            className: 'px-4 pt-4',
            children: [jsx(DialogTitle, { children: title }), jsx(DialogDescription, { children: 'Search all 32 NHL clubs.' })]
          }),
          jsxs('div', {
            className: 'nhl-search-field mx-4',
            children: [
              jsx(Search, { className: 'size-4' }),
              jsx(Input, {
                autoFocus: true,
                onChange: event => setSearch(event.target.value),
                placeholder: 'Team name or abbreviation…',
                value: search
              })
            ]
          }),
          jsx(ScrollArea, {
            className: 'h-[360px] px-2 pb-3',
            children: jsx('div', {
              className: 'nhl-team-picker-list',
              children: results.map(team => jsx('button', {
                className: 'nhl-picker-row',
                onClick: () => {
                  openTeam(team.abbr)
                  onOpenChange(false)
                },
                type: 'button',
                children: jsxs('span', {
                  className: 'contents',
                  children: [
                    jsx(TeamMark, { abbr: team.abbr, size: 'md' }),
                    jsxs('span', {
                      className: 'min-w-0 text-left',
                      children: [
                        jsx('strong', { className: 'block truncate', children: team.name }),
                        jsx('span', { className: 'nhl-muted', children: `${team.abbr} · ${team.division}` })
                      ]
                    }),
                    prefs.defaultTeam === team.abbr
                      ? jsx(Badge, { variant: 'secondary', children: 'Default' })
                      : prefs.secondaryTeams.includes(team.abbr)
                        ? jsx(Badge, { variant: 'outline', children: 'Secondary' })
                        : jsx(ArrowUpRight, { className: 'ml-auto size-3.5 text-(--ui-text-quaternary)' })
                  ]
                })
              }, team.abbr))
            })
          })
        ]
      })
    })
  })
}

function TeamChoice({ value, onChange }) {
  const [search, setSearch] = useState('')
  const query = search.trim().toLowerCase()
  const teams = TEAMS.filter(team => !query || team.name.toLowerCase().includes(query) || team.abbr.toLowerCase().includes(query))
  return jsxs('div', {
    className: 'nhl-choice',
    children: [
      jsxs('div', {
        className: 'nhl-search-field',
        children: [
          jsx(Search, { className: 'size-3.5' }),
          jsx(Input, { onChange: event => setSearch(event.target.value), placeholder: 'Find a team…', value: search })
        ]
      }),
      jsx('div', {
        className: 'nhl-choice-grid',
        children: teams.map(team => jsxs('button', {
          className: cn('nhl-choice-team', value === team.abbr && 'is-selected'),
          onClick: () => onChange(team.abbr),
          type: 'button',
          children: [jsx(TeamMark, { abbr: team.abbr, size: 'sm' }), jsx('span', { children: team.abbr }), value === team.abbr ? jsx(Check, { className: 'size-3' }) : null]
        }, team.abbr))
      })
    ]
  })
}

function SettingsDialog({ open, onOpenChange }) {
  const prefs = useNhlPreferences()
  const [draft, setDraft] = useState(prefs)
  const toggleSecondary = abbr => {
    if (abbr === draft.defaultTeam) return
    setDraft(current => ({
      ...current,
      secondaryTeams: current.secondaryTeams.includes(abbr)
        ? current.secondaryTeams.filter(code => code !== abbr)
        : [...current.secondaryTeams, abbr]
    }))
  }
  return jsx(Dialog, {
    open,
    onOpenChange,
    children: jsx(DialogContent, {
      className: 'max-w-2xl',
      children: jsxs('div', {
        className: 'nhl-settings',
        children: [
          jsxs(DialogHeader, {
            children: [
              jsx(DialogTitle, { children: 'NHL Center settings' }),
              jsx(DialogDescription, { children: 'Choose the clubs you follow and how the workspace behaves.' })
            ]
          }),
          jsx(ScrollArea, {
            className: 'max-h-[65vh] pr-3',
            children: jsxs('div', {
              className: 'space-y-5 py-2',
              children: [
                jsxs('section', {
                  children: [
                    jsx('h3', { className: 'nhl-setting-title', children: 'Default team' }),
                    jsx('p', { className: 'nhl-muted mb-2', children: 'Always opens first and cannot be closed.' }),
                    jsx(TeamChoice, {
                      value: draft.defaultTeam,
                      onChange: abbr => setDraft(current => ({
                        ...current,
                        defaultTeam: abbr,
                        activeTeam: abbr,
                        secondaryTeams: current.secondaryTeams.filter(code => code !== abbr),
                        openTeams: current.openTeams.filter(code => code !== abbr)
                      }))
                    })
                  ]
                }),
                jsxs('section', {
                  children: [
                    jsx('h3', { className: 'nhl-setting-title', children: 'Secondary teams' }),
                    jsx('p', { className: 'nhl-muted mb-2', children: 'Tracked in comparison view and available as one-click shortcuts.' }),
                    jsx('div', {
                      className: 'nhl-secondary-grid',
                      children: TEAMS.filter(team => team.abbr !== draft.defaultTeam).map(team => jsxs('button', {
                        className: cn('nhl-secondary-team', draft.secondaryTeams.includes(team.abbr) && 'is-selected'),
                        onClick: () => toggleSecondary(team.abbr),
                        type: 'button',
                        children: [
                          jsx(TeamMark, { abbr: team.abbr, size: 'sm' }),
                          jsx('span', { className: 'truncate', children: team.name }),
                          draft.secondaryTeams.includes(team.abbr) ? jsx(Check, { className: 'ml-auto size-3.5' }) : null
                        ]
                      }, team.abbr))
                    })
                  ]
                }),
                jsxs('section', {
                  className: 'nhl-setting-list',
                  children: [
                    jsx(SettingToggle, {
                      checked: draft.comparison,
                      detail: 'Adds a side-by-side standings and form dashboard.',
                      label: 'Enable comparison view',
                      onChange: checked => setDraft(current => ({ ...current, comparison: checked }))
                    }),
                    jsx(SettingToggle, {
                      checked: draft.showPreseason,
                      detail: 'Include exhibition games in team schedules.',
                      label: 'Show preseason games',
                      onChange: checked => setDraft(current => ({ ...current, showPreseason: checked }))
                    }),
                    jsx(SettingToggle, {
                      checked: draft.dense,
                      detail: 'Tighten cards and rows to fit more information.',
                      label: 'Compact information density',
                      onChange: checked => setDraft(current => ({ ...current, dense: checked }))
                    })
                  ]
                })
              ]
            })
          }),
          jsxs(DialogFooter, {
            children: [
              jsx(Button, { onClick: () => onOpenChange(false), variant: 'ghost', children: 'Cancel' }),
              jsx(Button, {
                onClick: () => {
                  setPrefs(draft)
                  onOpenChange(false)
                  host.notify({ kind: 'success', message: 'NHL Center preferences saved' })
                },
                children: 'Save preferences'
              })
            ]
          })
        ]
      })
    })
  })
}

function SettingToggle({ checked, detail, label, onChange }) {
  return jsxs('label', {
    className: 'nhl-setting-toggle',
    children: [
      jsxs('span', {
        children: [jsx('strong', { className: 'block', children: label }), jsx('span', { className: 'nhl-muted', children: detail })]
      }),
      jsx(Switch, { checked, onCheckedChange: onChange })
    ]
  })
}

function LeagueTicker({ scores, activeTeam }) {
  const games = scores?.games || []
  if (!games.length) return null
  return jsxs('section', {
    className: 'nhl-ticker',
    children: [
      jsxs('div', {
        className: 'nhl-section-label',
        children: [jsx(Zap, { className: 'size-3.5' }), jsx('span', { children: 'League scoreboard' })]
      }),
      jsx('div', {
        className: 'nhl-ticker-scroll',
        children: games.map(game => jsx(MiniGameCard, { compact: true, focusTeam: activeTeam, game }, game.id))
      })
    ]
  })
}

function TeamHero({ abbr, row, nextGame, liveGame }) {
  const team = TEAM_BY_ABBR[abbr]
  const game = liveGame || nextGame
  return jsxs('section', {
    className: 'nhl-hero',
    children: [
      jsxs('div', {
        className: 'nhl-hero-team',
        children: [
          jsx(TeamMark, { abbr, size: 'xl' }),
          jsxs('div', {
            className: 'min-w-0',
            children: [
              jsx('span', { className: 'nhl-kicker', children: `${team.conference} · ${team.division}` }),
              jsx('h1', { children: team.name }),
              jsxs('div', {
                className: 'nhl-hero-record',
                children: [
                  jsx('strong', { children: record(row) }),
                  jsx('span', { children: `${row?.points ?? '—'} PTS` }),
                  row?.divisionSequence ? jsx('span', { children: `#${row.divisionSequence} ${team.division}` }) : null
                ]
              })
            ]
          })
        ]
      }),
      game
        ? jsxs('button', {
            className: cn('nhl-next-game', gameIsLive(game) && 'is-live'),
            onClick: () => openExternal(nhlGameUrl(game)),
            type: 'button',
            children: [
              jsxs('span', {
                children: [jsx('small', { children: gameIsLive(game) ? 'LIVE NOW' : 'NEXT GAME' }), jsx('strong', { children: `${gameSide(game, abbr)} ${gameOpponent(game, abbr)?.abbrev || 'TBD'}` })]
              }),
              jsxs('span', {
                className: 'text-right',
                children: [
                  jsx('strong', { children: gameTime(game) }),
                  jsx('small', { children: gameIsLive(game) ? 'Open Gamecenter' : formatDate(game.startTimeUTC, { weekday: 'short', month: 'short', day: 'numeric' }) })
                ]
              })
            ]
          })
        : jsx('div', { className: 'nhl-next-game', children: jsx('span', { className: 'nhl-muted', children: 'Schedule not available' }) })
    ]
  })
}

function StatCard({ label, value, detail }) {
  return jsxs('div', {
    className: 'nhl-stat-card',
    children: [jsx('span', { children: label }), jsx('strong', { children: value }), detail ? jsx('small', { children: detail }) : null]
  })
}

function nhlOverviewPlayers(stats, roster, officialOnly = false) {
  const official = [...(stats?.skaters || [])].sort((a, b) => (b.points || 0) - (a.points || 0)).slice(0, 5)
  if (official.length || officialOnly) return official
  return flattenAthletes(roster).flatMap(player => {
    const playerId = typeof player?.id === 'string' || typeof player?.id === 'number' ? String(player.id) : String(player?.uid || '').match(/~a:(\d+)/)?.[1]
    return playerId ? [{ ...player, kind: 'espn', playerId }] : []
  }).slice(0, 5)
}

function divisionLeadersCard(standings, abbr) {
  const row = (standings?.standings || []).find(item => standingsTeam(item) === abbr)
  const divisionName = row?.divisionName || TEAM_BY_ABBR[abbr]?.division
  if (!divisionName) return null
  const division = (standings?.standings || []).filter(item => (item.divisionName || TEAM_BY_ABBR[standingsTeam(item)]?.division) === divisionName)
  if (division.length < 2) return null
  const ranked = [...division].sort((a, b) => (b.points ?? 0) - (a.points ?? 0)).slice(0, 3)
  return jsxs('section', {
    className: 'nhl-card',
    children: [
      jsx(SectionHeader, { icon: BarChart3, title: `${divisionName} leaders` }),
      jsx('div', { className: 'nhl-leaders', children: ranked.map((item, index) => {
        const teamAbbr = standingsTeam(item)
        const isOwn = teamAbbr === abbr
        return jsxs('button', {
          'aria-label': `Open ${TEAM_BY_ABBR[teamAbbr]?.name || teamAbbr} division standings`,
          className: cn('nhl-leader-row', isOwn && 'is-you'),
          onClick: () => { setPrefs({ activeTeam: teamAbbr }); haptic('tap'); host.navigate(ROUTE) },
          type: 'button',
          children: [
            jsx('span', { className: 'nhl-rank', children: index + 1 }),
            jsx(TeamMark, { abbr: teamAbbr, size: 'sm' }),
            jsxs('span', { className: 'min-w-0', children: [jsx('strong', { className: 'block truncate', children: TEAM_BY_ABBR[teamAbbr]?.name || teamAbbr }), jsx('small', { children: `${item.wins ?? 0}-${item.losses ?? 0}-${item.otLosses ?? 0}` })] }),
            jsx('strong', { className: 'ml-auto', children: `${item.points ?? 0} P` })
          ]
        }, teamAbbr)
      }) })
    ]
  })
}

function OverviewSection({ abbr, row, schedule, scores, stats, statsAuthoritative = false, roster, news, onSelectPlayer }) {
  const standings = useStandings().data
  const allGames = schedule?.games || []
  const visibleGames = allGames.filter(game => currentNhlPreferences().showPreseason || game.gameType !== 1)
  const recent = visibleGames.filter(gameIsFinal).slice(-3).reverse()
  const live = visibleGames.find(game => gameHasTeam(game, abbr) && gameIsLive(game))
  const upcoming = visibleGames.filter(game => game.phase === 'scheduled').slice(0, 3)
  const skaters = nhlOverviewPlayers(stats, roster, statsAuthoritative)
  const nonTradeStories = (news?.items || []).filter(story => !storyIsTradeRelated(story))
  const stories = nonTradeStories.filter(story => storyMatchesTeam(story, abbr)).slice(0, 4)
  return jsxs('div', {
    className: 'nhl-dashboard-grid',
    children: [
      jsxs('section', {
        className: 'nhl-card nhl-card-span-2',
        children: [
          jsx(SectionHeader, { icon: Clock, title: live ? 'Live game' : 'Schedule pulse', action: jsx('button', { className: 'nhl-link', onClick: () => setPrefs({ section: 'games' }), type: 'button', children: 'Full schedule' }) }),
          jsx('div', {
            className: 'nhl-game-grid',
            children: (live ? [live, ...upcoming.slice(0, 2)] : [...recent.slice(0, 1), ...upcoming.slice(0, 2)]).map(game => jsx(MiniGameCard, { focusTeam: abbr, game }, game.id))
          })
        ]
      }),
      jsxs('section', {
        className: 'nhl-card',
        children: [
          jsx(SectionHeader, { icon: BarChart3, title: 'Season snapshot' }),
          jsx('div', {
            className: 'nhl-stat-grid',
            children: [
              jsx(StatCard, { label: 'Record', value: record(row), detail: `${row?.points ?? '—'} points` }),
              jsx(StatCard, { label: 'Goal diff', value: row?.goalDifferential != null ? `${row.goalDifferential > 0 ? '+' : ''}${row.goalDifferential}` : '—', detail: `${row?.goalFor ?? '—'} GF · ${row?.goalAgainst ?? '—'} GA` }),
              jsx(StatCard, { label: 'Last 10', value: row ? `${row.l10Wins ?? 0}-${row.l10Losses ?? 0}-${row.l10OtLosses ?? 0}` : '—', detail: row?.streakCode ? `${row.streakCode}${row.streakCount || ''} streak` : 'Current form' }),
              jsx(StatCard, { label: 'Point %', value: row?.pointPctg != null ? row.pointPctg.toFixed(3).replace(/^0/, '') : '—', detail: `#${row?.leagueSequence ?? '—'} NHL` })
            ]
          })
        ]
      }),
      divisionLeadersCard(standings, abbr),
      jsxs('section', {
        className: 'nhl-card',
        children: [
          jsx(SectionHeader, { icon: Users, title: 'Team leaders', action: jsx('button', { className: 'nhl-link', onClick: () => setPrefs({ section: 'roster' }), type: 'button', children: 'Roster' }) }),
          skaters.length
            ? jsx('div', {
                className: 'nhl-leaders',
                children: skaters.map((player, index) => {
                  const name = player.displayName || player.fullName || `${local(player.firstName)} ${local(player.lastName)}`.trim()
                  const headshot = typeof player.headshot === 'string' ? player.headshot : player.headshot?.href
                  return jsxs('button', {
                    'aria-label': `Open ${name} profile and statistics`,
                    className: 'nhl-leader-row sport-player-button',
                    onClick: () => onSelectPlayer({ kind: player.kind || 'nhl', id: player.playerId, league: player.kind === 'espn' ? NHL_ESPN_LEAGUE : undefined, player }),
                    type: 'button',
                    children: [
                      jsx('span', { className: 'nhl-rank', children: index + 1 }),
                      headshot ? jsx('img', { alt: '', loading: 'lazy', src: headshot }) : null,
                      jsxs('span', {
                        className: 'min-w-0',
                        children: [jsx('strong', { className: 'block truncate', children: name }), jsx('small', { children: player.kind === 'espn' ? `${player.position?.abbreviation || player.position?.displayName || 'Player'} · Open full profile` : `${player.goals || 0} G · ${player.assists || 0} A` })]
                      }),
                      jsx('strong', { className: 'ml-auto', children: player.kind === 'espn' ? 'PROFILE' : `${player.points ?? 0} P` }),
                      jsx(ChevronRight, { className: 'size-3.5 player-card-chevron' })
                    ]
                  }, player.playerId)
                })
              })
            : jsx(EmptyMessage, { icon: Users, title: 'Player stats unavailable' })
        ]
      }),
      jsxs('section', {
        className: 'nhl-card nhl-card-span-2',
        children: [
          jsx(SectionHeader, { icon: FileText, title: `${TEAM_BY_ABBR[abbr].name} news`, action: jsx('button', { className: 'nhl-link', onClick: () => setPrefs({ section: 'news' }), type: 'button', children: 'All team news' }) }),
          jsx(NewsGrid, { compact: true, stories, team: abbr })
        ]
      })
    ]
  })
}

function SectionHeader({ action, icon: Icon, title }) {
  return jsxs('div', {
    className: 'nhl-section-header',
    children: [jsxs('h2', { children: [Icon ? jsx(Icon, { className: 'size-4' }) : null, title] }), action || null]
  })
}

function GamesSection({ abbr, schedule, scores }) {
  const prefs = useNhlPreferences()
  const all = (schedule?.games || []).filter(game => prefs.showPreseason || game.gameType !== 1)
  const live = all.filter(game => gameHasTeam(game, abbr) && gameIsLive(game))
  const recent = all.filter(gameIsFinal).slice(-8).reverse()
  const upcoming = all.filter(game => game.phase === 'scheduled').slice(0, 12)
  return jsxs('div', {
    className: 'space-y-4',
    children: [
      live.length ? jsxs('section', { className: 'nhl-card', children: [jsx(SectionHeader, { icon: Zap, title: 'Live now' }), jsx('div', { className: 'nhl-game-grid', children: live.map(game => jsx(MiniGameCard, { focusTeam: abbr, game }, game.id)) })] }) : null,
      jsxs('section', {
        className: 'nhl-card',
        children: [
          jsx(SectionHeader, { icon: Clock, title: 'Upcoming games' }),
          upcoming.length
            ? jsx('div', { className: 'nhl-schedule-list', children: upcoming.map(game => jsx(ScheduleRow, { abbr, game }, game.id)) })
            : jsx(EmptyMessage, { icon: Clock, title: 'No upcoming games found', detail: 'The next season schedule may not be published yet.' })
        ]
      }),
      jsxs('section', {
        className: 'nhl-card',
        children: [
          jsx(SectionHeader, { icon: Activity, title: 'Recent results' }),
          recent.length
            ? jsx('div', { className: 'nhl-schedule-list', children: recent.map(game => jsx(ScheduleRow, { abbr, game }, game.id)) })
            : jsx(EmptyMessage, { icon: Activity, title: 'No recent results found' })
        ]
      })
    ]
  })
}

function ScheduleRow({ abbr, game }) {
  const opponent = gameOpponent(game, abbr) || {}
  const result = gameResult(game, abbr)
  return jsxs('button', {
    className: 'nhl-schedule-row',
    onClick: () => openExternal(nhlGameUrl(game)),
    type: 'button',
    children: [
      jsxs('span', {
        className: 'nhl-date-box',
        children: [jsx('strong', { children: formatDate(game.startTimeUTC || game.gameDate, { day: '2-digit' }) }), jsx('small', { children: formatDate(game.startTimeUTC || game.gameDate, { month: 'short' }) })]
      }),
      jsx(TeamMark, { abbr: opponent.abbrev, size: 'md' }),
      jsxs('span', {
        className: 'min-w-0 text-left',
        children: [jsx('strong', { className: 'block truncate', children: `${gameSide(game, abbr)} ${TEAM_BY_ABBR[opponent.abbrev]?.name || local(opponent.commonName) || 'TBD'}` }), jsx('small', { className: 'nhl-muted', children: local(game.venue) || 'Venue TBD' })]
      }),
      jsxs('span', {
        className: 'ml-auto text-right',
        children: [jsx('strong', { className: cn(result.startsWith('W') && 'text-(--ui-accent)'), children: result || gameTime(game) }), jsx('small', { className: 'block nhl-muted', children: (game.tvBroadcasts || []).map(item => item.network).slice(0, 2).join(' · ') || 'NHL Gamecenter' })]
      }),
      jsx(ExternalLink, { className: 'size-3 text-(--ui-text-quaternary)' })
    ]
  })
}

function NewsGrid({ stories, team, compact = false, transaction = false }) {
  if (!stories.length) return jsx(EmptyMessage, { icon: FileText, title: transaction ? 'No recent transaction stories' : 'No recent stories', detail: 'The aggregated hockey feeds have no matching items right now.' })
  return jsx('div', {
    className: cn('nhl-news-grid', compact && 'is-compact'),
    children: stories.map(story => {
      const matches = team && storyMatchesTeam(story, team)
      const source = storySource(story)
      return jsxs('article', {
        className: 'nhl-story',
        onClick: () => openExternal(storyUrl(story)),
        children: [
          jsx(StoryVisual, { story }),
          jsxs('div', {
            className: 'nhl-story-body',
            children: [
              jsxs('div', {
                className: 'nhl-story-meta',
                children: [
                  jsx(Badge, { variant: matches || transaction ? 'secondary' : 'outline', children: source }),
                  jsx('span', { children: story.contentDate ? fromNow(story.contentDate) : '' })
                ]
              }),
              jsx('h3', { children: story.headline || story.title }),
              !compact && story.summary ? jsx('p', { children: story.summary.replace(/\s+/g, ' ').slice(0, 190) }) : null,
              jsxs('button', { className: 'nhl-link mt-auto', type: 'button', children: [`Read on ${source}`, jsx(ArrowUpRight, { className: 'size-3' })] })
            ]
          })
        ]
      }, story._entityId || story.slug)
    })
  })
}

function tradeArticleText(story, detail) {
  const markdown = (detail?.parts || []).filter(part => part.type === 'markdown' && part.content).map(part => part.content).join('\n\n')
  return (markdown || story?.summary || '')
    .replace(/<forge-entity\b[^>]*>([\s\S]*?)<\/forge-entity>/gi, '$1')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/[\*_]/g, '')
    .replace(/\u00a0/g, ' ')
    .trim()
}

function teamAliases(team) {
  if (!team) return []
  const words = team.name.toLowerCase().split(/\s+/)
  return [team.name.toLowerCase(), words[words.length - 1]]
}

function resolveTradeTeams(story) {
  const tagged = [...new Set((story?.tags || []).map(tag => tag?.extraData?.abbreviation).filter(code => TEAM_CODES.has(code)))]
  const headline = `${story?.headline || story?.title || ''}`.toLowerCase()
  const evidence = `${story?.summary || headline}`.toLowerCase()
  const acquisition = evidence.match(/^(?:the\s+)?(.+?)\s+(?:has|have)\s+acquired\b[\s\S]+?\bfrom\s+(?:the\s+)?(.+?)\s+in exchange for\b/i)
  const tradeMarker = headline.indexOf(' traded to ')
  const afterTrade = tradeMarker >= 0 ? headline.slice(tradeMarker + 11) : ''
  const sourceMatch = afterTrade.match(/\s+(?:by|from)\s+/)
  const destinationFragment = sourceMatch ? afterTrade.slice(0, sourceMatch.index) : afterTrade
  const sourceFragment = sourceMatch ? afterTrade.slice((sourceMatch.index || 0) + sourceMatch[0].length) : ''
  const findIn = fragment => TEAMS.find(team => teamAliases(team).some(alias => fragment.includes(alias)))?.abbr
  if (acquisition) {
    const acquisitionTo = findIn(acquisition[1])
    const acquisitionFrom = findIn(acquisition[2])
    if (acquisitionTo || acquisitionFrom) return { from: acquisitionFrom || null, to: acquisitionTo || null }
  }
  const to = findIn(destinationFragment)
  const from = findIn(sourceFragment)
  return { from: from || tagged.find(code => code !== to) || tagged[0] || null, to: to || tagged.find(code => code !== from) || tagged[1] || tagged[0] || null }
}

function conciseTradeReceivedPackage(value) {
  const received = String(value || '').match(/\breceived\s+([^\n]+)/i)?.[1]?.trim() || ''
  return received
    .replace(/,\s+(?:who|which)\b[\s\S]*$/i, '')
    .replace(/\.(?:\s|$)[\s\S]*$/, '')
    .trim()
}

function tradePackages(story, detail) {
  const headline = `${story?.headline || story?.title || ''}`
  const text = tradeArticleText(story, detail)
  const firstParagraph = text.split(/\n\s*\n/).find(Boolean) || story?.summary || ''
  const acquisition = firstParagraph.match(/\b(?:has|have)\s+acquired\s+(.+?)\s+from\s+(?:the\s+)?(.+?)\s+in exchange for\s+(.+?)(?:\.|$)/i)
  if (acquisition) return { moved: acquisition[1].trim(), received: acquisition[3].trim() }
  const moved = headline.split(/\s+traded\s+/i)[0].trim() || 'Player rights / assets'
  const headlineTradeFor = headline.match(/\btraded\b([\s\S]*?)\sfor\s+(.+)$/i)
  const headlineReceived = headlineTradeFor && !headlineTradeFor[1].includes(',') ? headlineTradeFor[2].trim() : ''
  const receivedParagraph = text.split(/\n\s*\n/).find(paragraph => /\breceived\b/i.test(paragraph))
  const received = headlineReceived
    || conciseTradeReceivedPackage(receivedParagraph)
    || firstParagraph.match(/\sfor\s+(.+?)(?:\.|$)/i)?.[1]?.trim()
    || 'Return package not stated in summary'
  return { moved, received }
}

const ROUND_NUMBERS = { first: 1, '1st': 1, second: 2, '2nd': 2, third: 3, '3rd': 3, fourth: 4, '4th': 4, fifth: 5, '5th': 5, sixth: 6, '6th': 6, seventh: 7, '7th': 7 }

function pickOutcomeMap(text) {
  const outcomes = new Map()
  const usedPattern = /No\.\s*(\d+)[^.\n]{0,140}?(?:used to select|selecting)\s+(?:forward|defenseman|goalie|goaltender)?\s*([A-ZÀ-ÖØ-Ý][\p{L}'’-]+(?:\s+[A-ZÀ-ÖØ-Ý][\p{L}'’-]+){1,3})/gu
  const parentheticalPattern = /No\.\s*(\d+)(?:\s+pick)?\s*\((?:forward|defenseman|goalie|goaltender)?\s*([A-ZÀ-ÖØ-Ý][\p{L}'’-]+(?:\s+[A-ZÀ-ÖØ-Ý][\p{L}'’-]+){1,3})\)/gu
  for (const pattern of [usedPattern, parentheticalPattern]) {
    for (const match of text.matchAll(pattern)) outcomes.set(Number(match[1]), match[2].trim())
  }
  return outcomes
}

function extractDraftPicks(text, outcomeText = text) {
  const outcomes = pickOutcomeMap(outcomeText)
  const picks = []
  const seen = new Set()
  const add = pick => {
    const key = pick.overall ? `${pick.year}-${pick.round || 0}-${pick.overall}` : `${pick.year}-${pick.round || 0}-unknown-${picks.length}`
    if (!seen.has(key)) { seen.add(key); picks.push({ ...pick, outcome: pick.overall ? outcomes.get(pick.overall) || null : null }) }
  }
  const roundPattern = /\b(conditional\s+)?(first|second|third|fourth|fifth|sixth|seventh|1st|2nd|3rd|4th|5th|6th|7th)[- ]round\s+(?:pick|selection)(?:\s+\(No\.\s*(\d+)\))?\s+in\s+the\s+(20\d{2})\s+NHL\s+Draft/gi
  for (const match of text.matchAll(roundPattern)) add({ conditional: Boolean(match[1]), round: ROUND_NUMBERS[match[2].toLowerCase()], overall: match[3] ? Number(match[3]) : null, year: Number(match[4]) })
  const exactPattern = /No\.\s*(\d+)\s+pick\s+in\s+the\s+(20\d{2})\s+NHL\s+Draft/gi
  for (const match of text.matchAll(exactPattern)) add({ conditional: false, round: Math.ceil(Number(match[1]) / 32), overall: Number(match[1]), year: Number(match[2]) })
  for (const paragraph of text.split(/\n\s*\n/)) {
    const year = Number(paragraph.match(/\b(20\d{2})\s+(?:NHL\s+)?[Dd]raft\b/)?.[1])
    if (!year) continue
    for (const match of paragraph.matchAll(/No\.\s*(\d+)\s+pick\b/gi)) {
      const overall = Number(match[1])
      add({ conditional: false, round: Math.ceil(overall / 32), overall, year })
    }
  }
  picks.sort((a, b) => a.year - b.year || (a.overall || a.round * 32) - (b.overall || b.round * 32))
  return picks
}

function tradeLineage(text) {
  const paragraphs = text.split(/\n\s*\n/).map(value => value.trim()).filter(Boolean)
  const relevant = paragraphs.filter(paragraph => /\b(previously acquired|used to select|later .*traded|conditional|future considerations|retained|condition converts?|originally acquired)\b/i.test(paragraph))
  return [...new Set(relevant)]
}

function PickNode({ pick, enrich = false, onInspect }) {
  const first = (pick.round - 1) * 32 + 1
  const last = pick.round * 32
  const currentYear = new Date().getFullYear()
  const outcomeQuery = useQuery({
    enabled: enrich && !pick.outcome && Boolean(pick.overall) && pick.year <= currentYear,
    queryKey: [ID, 'draft-outcome', pick.year, pick.overall],
    queryFn: () => fetchDraftOutcome(pick.year, pick.overall),
    staleTime: 7 * 24 * 60 * 60 * 1000,
    retry: 0
  })
  const outcome = pick.outcome || outcomeQuery.data?.name
  let detail = pick.overall ? `No. ${pick.overall} overall` : `Expected band: No. ${first}–${last} overall`
  if (outcome) detail = `Became ${outcome}`
  else if (pick.year < currentYear && !pick.overall) detail = 'Draft completed · outcome unresolved in source'
  return jsxs(onInspect ? 'button' : 'div', {
    ...(onInspect ? { type: 'button', onClick: () => onInspect({ kind: 'asset', label: `${pick.year} ${pick.conditional ? 'conditional ' : ''}round ${pick.round} draft pick`, raw: `${pick.year} NHL Draft · ${detail}`, type: pick.conditional ? 'Conditional draft pick' : 'Draft pick', note: outcome ? `Official selection outcome: ${outcome}.` : 'The exact source conditions or selection outcome are not available beyond the wording shown.' }) } : {}),
    className: 'nhl-pick-node',
    children: [
      jsxs('span', { children: [jsx(Badge, { variant: pick.conditional ? 'secondary' : 'outline', children: pick.conditional ? 'CONDITIONAL' : `ROUND ${pick.round}` }), jsx('small', { children: `${pick.year} NHL Draft` })] }),
      jsx('strong', { children: detail }),
      !pick.overall && pick.year >= currentYear ? jsx('small', { children: 'Exact slot depends on the originating club, lottery/playoff order and any trade conditions.' }) : null,
      outcomeQuery.isFetching ? jsx('small', { children: 'Resolving selection through official NHL records…' }) : null,
      enrich && pick.overall && pick.year <= currentYear && !outcome && !outcomeQuery.isFetching ? jsx('small', { children: 'Selection outcome is not available in the official player index.' }) : null
    ]
  })
}

function TradeTeam({ abbr, fallback, onOpen }) {
  const children = [abbr ? jsx(TeamMark, { abbr, size: 'md' }) : jsx('span', { className: 'nhl-team-mark nhl-team-mark-md', children: jsx(Activity, { className: 'size-4' }) }), jsx('strong', { children: abbr ? TEAM_BY_ABBR[abbr].name : fallback })]
  return abbr && onOpen
    ? jsxs('button', { 'aria-label': `Open team intelligence for ${TEAM_BY_ABBR[abbr].name}`, className: 'nhl-trade-team trade-team-button', onClick: () => onOpen(abbr), type: 'button', children })
    : jsxs('span', { className: 'nhl-trade-team', children })
}

function TradeTree({ detail, story, participants = [], onAsset, onPlayer, onTeam }) {
  const text = tradeArticleText(story, detail)
  const teams = resolveTradeTeams(story)
  const packages = tradePackages(story, detail)
  const identityUnavailableNames = taglessTradeSubjectNames(story)
  const picks = extractDraftPicks(`${packages.moved}\n\n${packages.received}`, text)
  return jsxs('div', {
    className: 'nhl-trade-tree',
    children: [
      jsxs('div', { className: 'nhl-trade-route', children: [jsx(TradeTeam, { abbr: teams.from, fallback: 'Sending club', onOpen: onTeam }), jsx(GitBranch, { className: 'size-5 text-(--ui-accent)' }), jsx(TradeTeam, { abbr: teams.to, fallback: 'Receiving club', onOpen: onTeam })] }),
      jsx('hr', { className: 'trade-team-divider' }),
      jsxs('div', {
        className: 'nhl-trade-packages',
        children: [
          jsxs('div', { children: [jsx('small', { children: `${teams.from || 'Club'} sends` }), jsx(TradeAssetButtons, { direction: `${teams.from || 'Club'} sends`, identityUnavailableNames, onInspect: onAsset, onPlayer, participants, value: packages.moved })] }),
          jsx('span', { children: '⇄' }),
          jsxs('div', { children: [jsx('small', { children: `${teams.to || 'Club'} sends` }), jsx(TradeAssetButtons, { direction: `${teams.to || 'Club'} sends`, identityUnavailableNames, onInspect: onAsset, onPlayer, participants, value: packages.received })] })
        ]
      }),
      picks.length ? jsxs('section', { className: 'nhl-pick-grid', children: [jsx('h4', { children: 'Draft-pick intelligence' }), ...picks.map((pick, index) => jsx(PickNode, { enrich: Boolean(detail), onInspect: onAsset, pick }, `${pick.year}-${pick.round}-${pick.overall || 0}-${index}`))] }) : null
    ]
  })
}

function TradeHistoryDialog({ story, query, open, onOpenChange, onCloseAutoFocus }) {
  const loading = !query.data && !query.isError
  const failed = !query.data && query.isError
  const lineage = query.data ? tradeLineage(tradeArticleText(story, query.data)) : []
  return jsx(Dialog, { open, onOpenChange, children: jsx(DialogContent, { className: 'trade-context-dialog max-w-2xl p-0', onCloseAutoFocus, children: jsxs('div', { className: 'trade-context-shell', children: [
    jsx(DialogHeader, { className: 'trade-context-header', children: jsxs('div', { children: [jsx(DialogTitle, { children: 'Full transaction history' }), jsx(DialogDescription, { children: `Publisher-stated lineage for ${story.headline || story.title || 'this trade'}.` })] }) }),
    jsxs('div', { className: 'trade-context-body', children: [
      loading ? jsx('p', { 'aria-live': 'polite', role: 'status', children: 'Loading full transaction history…' }) : null,
      failed ? jsxs('div', { 'aria-live': 'polite', role: 'alert', className: 'trade-history-error', children: [jsx('p', { children: 'Full transaction history could not be loaded.' }), jsx(Button, { onClick: () => query.refetch(), size: 'sm', variant: 'outline', children: 'Retry' })] }) : null,
      !loading && !failed && lineage.length ? jsxs('section', { className: 'nhl-lineage', children: [jsx('h4', { children: 'Transaction lineage' }), jsx('ol', { children: lineage.map((step, index) => jsx('li', { children: step }, `${index}-${step.slice(0, 40)}`)) })] }) : null,
      !loading && !failed && !lineage.length ? jsx('p', { children: 'No additional transaction lineage is stated in the publisher record.' }) : null
    ] }),
    jsx(DialogFooter, { className: 'trade-context-footer', children: jsx(Button, { onClick: () => onOpenChange(false), children: 'Back to trade' }) })
  ] }) }) })
}

function TradeCard({ story }) {
  const [historyOpen, setHistoryOpen] = useState(false)
  const [intelligenceOpen, setIntelligenceOpen] = useState(false)
  const [selectedPlayer, setSelectedPlayer] = useState(null)
  const [selectedTeam, setSelectedTeam] = useState(null)
  const [context, setContext] = useState(null)
  const intelligenceFocus = useDialogFocusReturn()
  const playerFocus = useDialogFocusReturn()
  const teamFocus = useDialogFocusReturn()
  const contextFocus = useDialogFocusReturn()
  const historyFocus = useDialogFocusReturn()
  const openIntelligence = () => { intelligenceFocus.remember(); setIntelligenceOpen(true) }
  const closeIntelligence = next => { if (!next) { setIntelligenceOpen(false); intelligenceFocus.restore() } }
  const openPlayer = selection => { playerFocus.remember(); setSelectedPlayer(selection) }
  const closePlayer = next => { if (!next) { setSelectedPlayer(null); playerFocus.restore() } }
  const openTeamIntelligence = team => { teamFocus.remember(); setSelectedTeam(team) }
  const closeTeamIntelligence = next => { if (!next) { setSelectedTeam(null); teamFocus.restore() } }
  const openContext = value => { contextFocus.remember(); setContext(value) }
  const closeContext = next => { if (!next) { setContext(null); contextFocus.restore() } }
  const openHistory = () => { historyFocus.remember(); setHistoryOpen(true) }
  const closeHistory = next => { if (!next) setHistoryOpen(false) }
  const restoreHistoryFocus = event => { event.preventDefault(); historyFocus.restore() }
  const isAhl = story.source === 'TheAHL.com'
  const detailQuery = useQuery({
    enabled: historyOpen && Boolean(story.selfUrl),
    queryKey: [ID, 'trade-detail', story._entityId || story.slug],
    queryFn: () => fetchJson(story.selfUrl),
    staleTime: 24 * 60 * 60 * 1000,
    retry: 1
  })
  const participants = nhlTradeParticipants(story, detailQuery.data)
  const title = story.headline || story.title
  return jsxs('div', {
    className: 'contents',
    children: [
      jsxs('article', {
        className: 'nhl-trade-card',
        children: [
          jsxs('header', {
            children: [
              jsxs('span', { children: [jsx(Badge, { variant: 'secondary', children: isAhl ? 'AHL-RELEVANT TRADE' : 'COMPLETED TRADE' }), jsx('button', { 'aria-label': `Inspect transaction date ${formatDate(story.contentDate, { year: 'numeric', month: 'short', day: 'numeric' })}`, className: 'trade-date-button', onClick: () => openContext({ kind: 'date', date: story.contentDate, label: formatDate(story.contentDate, { year: 'numeric', month: 'long', day: 'numeric' }), source: isAhl ? 'TheAHL.com' : 'NHL.com' }), type: 'button', children: formatDate(story.contentDate, { year: 'numeric', month: 'short', day: 'numeric' }) }), participants.length ? jsx(Badge, { variant: 'outline', children: `${participants.length} PLAYER${participants.length === 1 ? '' : 'S'} LINKED` }) : null] }),
              jsx('h3', { children: title }),
              jsx('small', { children: isAhl ? 'Source: official TheAHL.com trade coverage' : 'Source: official NHL trade coverage' })
            ]
          }),
          jsx(TradeTree, { detail: detailQuery.data, onAsset: openContext, onPlayer: openIntelligence, onTeam: abbr => openTeamIntelligence({ abbr, name: TEAM_BY_ABBR[abbr]?.name }), participants, story }),
          jsxs('footer', {
            children: [
              participants.length ? jsx(Button, { onClick: openIntelligence, size: 'sm', variant: 'secondary', children: jsxs('span', { className: 'flex items-center gap-1.5', children: [jsx(Users, { className: 'size-3.5' }), participants.length > 1 ? 'Player status & compare' : 'Player status'] }) }) : null,
              story.selfUrl ? jsx(Button, { onClick: openHistory, size: 'sm', variant: 'outline', children: 'Trace full deal' }) : null,
              jsx(Button, { onClick: () => openContext({ kind: 'evidence', date: story.contentDate, description: cleanText(story.summary || title).slice(0, 600), evidenceLabel: 'PUBLISHER STORY SUMMARY', label: title, source: isAhl ? 'TheAHL.com' : 'NHL.com', sourceUrl: story.url || (story.slug ? `${NHL_SITE}/news/${story.slug}` : ''), confidence: isAhl ? 'Official AHL trade coverage' : 'Official NHL trade coverage' }), size: 'sm', variant: 'ghost', children: jsxs('span', { className: 'flex items-center gap-1', children: ['Inspect evidence', jsx(FileText, { className: 'size-3' })] }) })
            ]
          })
        ]
      }),
      historyOpen ? jsx(TradeHistoryDialog, { onCloseAutoFocus: restoreHistoryFocus, onOpenChange: closeHistory, open: true, query: detailQuery, story }) : null,
      intelligenceOpen && participants.length ? jsx(TradeIntelligenceDialog, { date: story.contentDate, league: NHL_ESPN_LEAGUE, onOpenChange: closeIntelligence, onOpenProfile: openPlayer, open: true, participants, source: isAhl ? 'TheAHL.com' : 'NHL.com', title }) : null,
      selectedPlayer ? jsx(PlayerProfileDialog, { closeLabel: 'Back to trade intelligence', onOpenChange: closePlayer, open: true, selection: selectedPlayer }) : null,
      selectedTeam ? jsx(TeamQuickViewDialog, { context: { description: title, role: 'Historical trade participant' }, league: { id: 'nhl', label: 'NHL' }, onOpenChange: closeTeamIntelligence, open: true, team: selectedTeam }) : null,
      context ? jsx(TradeContextDialog, { context, onOpenChange: closeContext, open: true }) : null
    ]
  })
}

function AffiliateToggle({ abbr }) {
  const prefs = useNhlPreferences()
  const affiliate = AHL_AFFILIATES[abbr]
  if (!affiliate) return null
  return jsxs('label', {
    className: 'nhl-affiliate-toggle',
    children: [
      jsxs('span', { children: [jsx(Badge, { variant: 'outline', children: 'AHL' }), jsxs('span', { children: [jsx('strong', { children: affiliate.name }), jsx('small', { children: 'Include selected team’s current affiliate' })] })] }),
      jsx(Switch, { checked: prefs.includeAhl, onCheckedChange: includeAhl => setPrefs({ includeAhl }) })
    ]
  })
}

function AhlTransactionLedger({ abbr, query }) {
  const affiliate = AHL_AFFILIATES[abbr]
  const items = query.data?.items || []
  return jsxs('section', {
    className: 'nhl-ahl-ledger',
    children: [
      jsxs('header', { children: [jsxs('span', { children: [jsx(Badge, { variant: 'secondary', children: 'AHL' }), jsxs('span', { children: [jsx('strong', { children: `${affiliate.name} transaction ledger` }), jsx('small', { children: 'Official affiliate roster movements; shown separately from confirmed NHL trades.' })] })] }), jsx(Button, { onClick: () => openExternal('https://theahl.com/stats/transactions'), size: 'sm', variant: 'ghost', children: 'Official ledger ↗' })] }),
      query.isLoading ? jsx(LoadingBlock, { className: 'h-28' }) : null,
      query.isError ? jsx(EmptyMessage, { icon: Activity, title: 'AHL ledger unavailable', detail: 'The official AHL transaction service could not be reached. NHL trades remain available.' }) : null,
      !query.isLoading && !query.isError && !items.length ? jsx(EmptyMessage, { icon: GitBranch, title: `No ${affiliate.name} transactions in this time range`, detail: 'Choose a wider range to inspect older affiliate roster movements.' }) : null,
      items.length ? jsx('div', { className: 'nhl-ahl-rows', children: items.slice(0, 100).map(item => jsxs('article', { children: [jsxs('span', { children: [jsx(Badge, { variant: item.type === 'ADD' ? 'secondary' : 'outline', children: item.type || 'MOVE' }), jsx('small', { children: formatDate(item.date, { year: 'numeric', month: 'short', day: 'numeric' }) })] }), jsxs('span', { children: [jsx('strong', { children: item.player }), jsx('small', { children: item.transaction })] })] }, `${item.date}-${item.player}-${item.transaction}`)) }) : null
    ]
  })
}

function TradeSection({ abbr, news, query }) {
  const prefs = useNhlPreferences()
  const [visibleCount, setVisibleCount] = useState(24)
  const [graphOpen, setGraphOpen] = useState(false)
  const graphFocus = useDialogFocusReturn()
  const openGraph = () => { graphFocus.remember(); setGraphOpen(true) }
  const closeGraph = next => { if (!next) { setGraphOpen(false); graphFocus.restore() } }
  const ahlQuery = useAhlTransactions(abbr, prefs.includeAhl)
  const range = TRADE_RANGES.find(item => item.id === prefs.tradeRange) || TRADE_RANGES[2]
  const cutoff = range.days == null ? null : Date.now() - range.days * 24 * 60 * 60 * 1000
  const nhlItems = (query.data?.items || []).filter(story => storyMatchesTeam(story, abbr))
  const identityKey = nhlItems.map(story => story._entityId || story.slug).join('|')
  const identityQuery = useQuery({
    enabled: query.isSuccess && Boolean(nhlItems.length),
    queryKey: [ID, 'nhl-trade-official-identities', identityKey],
    queryFn: () => enrichNhlTradeStories(nhlItems),
    staleTime: 24 * 60 * 60 * 1000,
    retry: 1
  })
  const enrichedNhlItems = identityQuery.data || nhlItems
  useEffect(() => {
    if (query.isSuccess && enrichedNhlItems.length) recordTransactionGraph('nhl', normalizeNhlGraphMovements(abbr, enrichedNhlItems))
  }, [abbr, query.data, query.isSuccess, identityQuery.data])
  const ahlItems = prefs.includeAhl ? (news?.items || []).filter(story =>
    story.source === 'TheAHL.com' &&
    storyIsCompletedTrade(story) &&
    storyMatchesAhlTrade(story, abbr) &&
    (!cutoff || new Date(story.contentDate || 0).getTime() >= cutoff)
  ) : []
  const items = [...new Map([...enrichedNhlItems, ...ahlItems].map(story => [story._entityId || story.slug, story])).values()]
    .sort((a, b) => new Date(b.contentDate || 0) - new Date(a.contentDate || 0))
  return jsxs('div', {
    className: 'space-y-4',
    children: [
      jsxs('div', {
        className: 'nhl-trade-toolbar',
        children: [
          jsxs('span', { children: [jsx(GitBranch, { className: 'size-5' }), jsxs('span', { children: [jsx('strong', { children: 'Completed-trade ledger' }), jsx('small', { children: 'Confirmed trades only. Rumors, signings, waivers and reaction stories are excluded.' })] })] }),
          jsxs('div', { className: 'trade-range-picker', children: [jsx('strong', { children: 'Timeline range' }), jsx(SegmentedControl, { onChange: tradeRange => { setVisibleCount(24); setPrefs({ tradeRange }) }, options: TRADE_RANGES, value: prefs.tradeRange })] }),
          jsx(Button, { onClick: openGraph, size: 'sm', variant: 'outline', children: 'Open transaction graph' })
        ]
      }),
      jsx(AffiliateToggle, { abbr }),
      jsx('p', { className: 'nhl-trade-disclosure', children: range.id === 'all' ? `Available archive shows ${TEAM_BY_ABBR[abbr].name} trades found in official NHL digital coverage from February 2016 onward; it is not a licensed exhaustive league transaction ledger.` : `Showing confirmed ${TEAM_BY_ABBR[abbr].name} trades published in the last ${range.label.toLowerCase()}.` }),
      query.isLoading ? jsxs('div', { className: 'space-y-3', children: [jsx(LoadingBlock, { className: 'h-52' }), jsx(LoadingBlock, { className: 'h-52' })] }) : null,
      query.isError ? jsx(DataError, { onRetry: () => query.refetch() }) : null,
      !query.isLoading && !query.isError && !items.length ? jsx(EmptyMessage, { icon: GitBranch, title: `No ${TEAM_BY_ABBR[abbr].name} trades in this time range`, detail: 'There are no confirmed trades involving the selected team. Choose a wider range to inspect older deals.' }) : null,
      items.length ? jsx('div', { className: 'nhl-trade-list', children: items.slice(0, visibleCount).map(story => jsx(TradeCard, { story }, story._entityId || story.slug)) }) : null,
      visibleCount < items.length ? jsx(Button, { className: 'w-full', onClick: () => setVisibleCount(value => value + 24), variant: 'outline', children: `Show 24 more · ${items.length - visibleCount} remaining` }) : null,
      prefs.includeAhl ? jsx(AhlTransactionLedger, { abbr, query: ahlQuery }) : null,
      graphOpen ? jsx(TransactionGraphDialog, { leagueId: 'nhl', onOpenChange: closeGraph, open: true, teamId: abbr }) : null
    ]
  })
}

function NewsSourceManagerDialog({ leagueId = 'nhl', open, onOpenChange }) {
  const isNhl = leagueId === 'nhl'
  const prefs = isNhl ? useNhlPreferences() : useSportPreferences()
  const [name, setName] = useState('')
  const [url, setUrl] = useState('')
  const [testing, setTesting] = useState(false)
  const [feedback, setFeedback] = useState(null)
  const leagueLabel = isNhl ? 'NHL hockey' : (GENERIC_LEAGUES[leagueId]?.label || 'team')
  const teamName = isNhl ? (TEAM_BY_ABBR[prefs.activeTeam]?.name || prefs.activeTeam) : (genericTeam(leagueId, prefs.favoriteTeams?.[leagueId] || prefs.activeTeams?.[leagueId])?.name || leagueLabel)
  const SUGGESTED_FEEDS = isNhl
    ? [
        { name: 'The Hockey News', url: 'https://thehockeynews.com/rss' },
        { name: 'NHL.com News', url: 'https://www.nhl.com/rss/news' },
        { name: 'ESPN NHL', url: 'https://www.espn.com/espn/rss/nhl/news' }
      ]
    : []

  const addSource = async (presetName, presetUrl) => {
    const cleanName = (presetName ?? name).trim()
    const cleanUrl = (presetUrl ?? url).trim()
    if (!cleanName || !/^https:\/\//i.test(cleanUrl)) {
      const message = 'Enter a source name and a valid HTTPS feed URL.'
      setFeedback({ kind: 'error', message })
      host.notify({ kind: 'warning', message })
      return
    }
    if (prefs.customNewsSources.some(source => source.url === cleanUrl)) {
      const message = 'That feed is already configured.'
      setFeedback({ kind: 'info', message })
      host.notify({ kind: 'info', message })
      return
    }
    setTesting(true)
    setFeedback({ kind: 'info', message: 'Testing this URL from the Hermes renderer…' })
    const result = await inspectNewsSource({ name: cleanName, team: isNhl ? prefs.activeTeam : (prefs.favoriteTeams?.[leagueId] || prefs.activeTeams?.[leagueId]), url: cleanUrl })
    setTesting(false)
    if (!result.ok) {
      setFeedback({ kind: 'error', message: result.error })
      host.notify({ kind: 'warning', message: `${cleanName} was not added: ${result.error}` })
      return
    }
    const id = `custom-${Date.now().toString(36)}`
    setPrefsForLeague(leagueId, current => ({
      ...current,
      customNewsSources: [...current.customNewsSources, { id, name: cleanName.slice(0, 48), url: cleanUrl }],
      newsSources: { ...current.newsSources, [id]: true }
    }))
    const detail = `${result.total} article${result.total === 1 ? '' : 's'} verified · ${result.matches} currently match ${teamName}`
    setFeedback({ kind: result.matches ? 'success' : 'info', message: detail })
    setName('')
    setUrl('')
    host.notify({ kind: result.matches ? 'success' : 'info', message: `${cleanName} added to SportTracker. ${detail}.` })
  }

  const removeSource = id => setPrefsForLeague(leagueId, current => ({
    ...current,
    customNewsSources: current.customNewsSources.filter(source => source.id !== id),
    newsSources: Object.fromEntries(Object.entries(current.newsSources).filter(([key]) => key !== id))
  }))

  const setPrefsForLeague = (lid, updater) => isNhl ? setPrefs(updater) : setSportPrefs(updater)

  return jsx(Dialog, {
    onOpenChange,
    open,
    children: jsxs(DialogContent, {
      className: 'max-w-xl',
      children: [
        jsxs(DialogHeader, {
          children: [
            jsx(DialogTitle, { children: `Add a ${leagueLabel} news source` }),
            jsx(DialogDescription, { children: 'Connect any browser-accessible RSS or Atom feed. New sources appear as toggles in the aggregator bar.' })
          ]
        }),
        jsxs('div', {
          className: 'nhl-source-form',
          children: [
            jsxs('label', { children: [jsx('span', { children: 'Source name' }), jsx(Input, { disabled: testing, onChange: event => { setName(event.target.value); setFeedback(null) }, placeholder: 'Example: Local Hockey Desk', value: name })] }),
            jsxs('label', { children: [jsx('span', { children: 'RSS, Atom, or full CORS-proxy URL' }), jsx(Input, { disabled: testing, onChange: event => { setUrl(event.target.value); setFeedback(null) }, onKeyDown: event => { if (event.key === 'Enter' && !testing) addSource() }, placeholder: 'https://example.com/nhl.xml', value: url })] }),
            jsx('small', { children: 'SportTracker tests the exact URL from the Hermes renderer before saving it. A proxy URL must return raw RSS/Atom and may still reject the upstream domain.' }),
            feedback ? jsx('p', { 'aria-live': 'polite', className: cn('nhl-source-feedback', `is-${feedback.kind}`), role: 'status', children: feedback.message }) : null,
            jsx(Button, { disabled: testing || !name.trim() || !url.trim(), onClick: () => addSource(), children: testing ? 'Testing feed…' : 'Test & add' })
          ]
        }),
        SUGGESTED_FEEDS.length ? jsxs('div', {
          className: 'nhl-custom-source-list',
          children: [jsx('strong', { children: 'Suggested feeds' }), ...SUGGESTED_FEEDS.map(feed => jsxs('div', {
            children: [jsxs('span', { children: [jsx('strong', { children: feed.name }), jsx('small', { children: feed.url })] }), jsx(IconButton, { label: `Add ${feed.name}`, disabled: testing || prefs.customNewsSources.some(source => source.url === feed.url), onClick: () => addSource(feed.name, feed.url), children: jsx(Plus, { className: 'size-4' }) })]
          }, feed.url))]
        }) : null,
        prefs.customNewsSources.length ? jsxs('div', {
          className: 'nhl-custom-source-list',
          children: [jsx('strong', { children: 'Custom sources' }), ...prefs.customNewsSources.map(source => jsxs('div', {
            children: [jsxs('span', { children: [jsx('strong', { children: source.name }), jsx('small', { children: source.url })] }), jsx(IconButton, { label: `Remove ${source.name}`, onClick: () => removeSource(source.id), children: jsx(X, { className: 'size-4' }) })]
          }, source.id))]
        }) : null,
        jsx(DialogFooter, { children: jsx(Button, { onClick: () => onOpenChange(false), variant: 'outline', children: 'Done' }) })
      ]
    })
  })
}

function NewsSection({ abbr, news }) {
  const prefs = useNhlPreferences()
  const [managerOpen, setManagerOpen] = useState(false)
  const filtered = (news?.items || []).filter(story => !storyIsTradeRelated(story) && (storyMatchesTeam(story, abbr) || (prefs.includeAhl && storyMatchesAffiliate(story, abbr))))
  const deduped = [...new Map(filtered.map(story => [story._entityId || story.slug, story])).values()]
  const sources = [...BUILTIN_NEWS_SOURCES, ...prefs.customNewsSources]
  const failedSources = new Set(news?.failedSources || [])
  const sourceErrors = news?.sourceErrors || {}
  const sourceCounts = news?.sourceCounts || {}
  const toggleSource = id => setPrefs(current => ({ ...current, newsSources: { ...current.newsSources, [id]: current.newsSources[id] === false } }))
  return jsxs('div', {
    className: 'space-y-4',
    children: [
      jsxs('div', {
        className: 'nhl-feed-banner',
        children: [
          jsx(FileText, { className: 'size-5' }),
          jsxs('span', {
            children: [
              jsx('strong', { className: 'block', children: 'Aggregated hockey newsroom' }),
              jsx('small', { children: prefs.includeAhl ? `${TEAM_BY_ABBR[abbr].name} + ${AHL_AFFILIATES[abbr].name} coverage only. Trade coverage is excluded.` : `${TEAM_BY_ABBR[abbr].name} coverage only. Trade coverage is excluded.` })
            ]
          }),
          jsxs('div', {
            className: 'nhl-source-list',
            children: [
              ...sources.map(source => {
                const enabled = prefs.newsSources[source.id] !== false
                const failed = enabled && failedSources.has(source.id)
                return jsxs('button', {
                  'aria-pressed': enabled,
                  className: cn('nhl-source-toggle', enabled && 'is-active', failed && 'is-failed'),
                  onClick: () => toggleSource(source.id),
                  title: failed
                    ? `${source.name}: ${sourceErrors[source.id] || 'The source could not be reached.'}`
                    : enabled
                      ? `${source.name}: ${sourceCounts[source.id] || 0} articles loaded before team filtering`
                      : `Enable ${source.name}`,
                  type: 'button',
                  children: [enabled ? jsx(Check, { className: 'size-3' }) : null, source.name]
                }, source.id)
              }),
              jsxs('button', { className: 'nhl-source-add', onClick: () => setManagerOpen(true), type: 'button', children: [jsx(Plus, { className: 'size-3' }), 'Add source'] })
            ]
          }),
          jsx('button', { className: 'nhl-source-add', onClick: () => setManagerOpen(true), title: 'Manage news sources', type: 'button', children: jsx(Settings, { className: 'size-3.5' }) })
        ]
      }),
      jsx(AffiliateToggle, { abbr }),
      jsx(NewsGrid, { stories: deduped.slice(0, 30), team: abbr }),
      jsx(NewsSourceManagerDialog, { leagueId: 'nhl', onOpenChange: setManagerOpen, open: managerOpen })
    ]
  })
}

function RosterSection({ roster, stats, onSelectPlayer }) {
  const statMap = new Map([...(stats?.skaters || []), ...(stats?.goalies || [])].map(player => [player.playerId, player]))
  const groups = [
    ['Forwards', roster?.forwards || []],
    ['Defense', roster?.defensemen || []],
    ['Goalies', roster?.goalies || []]
  ]
  return jsxs('div', {
    className: 'space-y-4',
    children: [jsx('p', { className: 'player-roster-hint', children: 'Select any player to open their complete official profile and statistics inside SportTracker.' }), ...groups.map(([label, players]) => jsxs('section', {
      className: 'nhl-card',
      children: [
        jsx(SectionHeader, { icon: Users, title: `${label} · ${players.length}` }),
        players.length
          ? jsx('div', {
              className: 'nhl-roster-grid',
              children: players.map(player => {
                const season = statMap.get(player.id)
                const name = `${local(player.firstName)} ${local(player.lastName)}`
                return jsxs('button', {
                  'aria-label': `Open ${name} profile and statistics`,
                  className: 'nhl-player-card sport-player-button',
                  onClick: () => onSelectPlayer({ kind: 'nhl', id: player.id, player }),
                  type: 'button',
                  children: [
                    player.headshot ? jsx('img', { alt: '', loading: 'lazy', src: player.headshot }) : jsx('div', { className: 'nhl-player-placeholder' }),
                    jsxs('span', {
                      className: 'min-w-0',
                      children: [
                        jsx('strong', { className: 'block truncate', children: name }),
                        jsx('small', { children: `${player.positionCode} · ${player.shootsCatches || '—'} shot` })
                      ]
                    }),
                    jsxs('span', { className: 'player-card-action', children: [jsx('strong', { children: season ? (player.positionCode === 'G' ? `${season.wins || 0} W` : `${season.points || 0} P`) : '—' }), jsx(ChevronRight, { className: 'size-3.5' })] })
                  ]
                }, player.id)
              })
            })
          : jsx(EmptyMessage, { icon: Users, title: `No ${label.toLowerCase()} listed` })
      ]
    }, label))]
  })
}

function CompareSection({ standings }) {
  const prefs = useNhlPreferences()
  const codes = [...new Set([prefs.defaultTeam, ...prefs.secondaryTeams, ...prefs.openTeams])]
  const rows = new Map((standings?.standings || []).map(row => [standingsTeam(row), row]))
  if (codes.length < 2) {
    return jsx(EmptyMessage, {
      icon: BarChart3,
      title: 'Add a team to compare',
      detail: 'Choose secondary teams in settings, or open another team tab.',
      action: jsx(Button, { onClick: () => host.notify({ kind: 'info', message: 'Open NHL Center settings to add secondary teams.' }), variant: 'outline', children: 'Comparison needs 2+ teams' })
    })
  }
  return jsxs('section', {
    className: 'nhl-card overflow-hidden',
    children: [
      jsx(SectionHeader, { icon: BarChart3, title: 'Team comparison' }),
      jsx('div', {
        className: 'nhl-compare-table-wrap',
        children: jsxs('table', {
          className: 'nhl-compare-table',
          children: [
            jsx('thead', { children: jsxs('tr', { children: [jsx('th', { children: 'Team' }), jsx('th', { children: 'Record' }), jsx('th', { children: 'PTS' }), jsx('th', { children: 'P%' }), jsx('th', { children: 'GF' }), jsx('th', { children: 'GA' }), jsx('th', { children: 'DIFF' }), jsx('th', { children: 'L10' }), jsx('th', { children: 'Streak' })] }) }),
            jsx('tbody', {
              children: codes.map(abbr => {
                const row = rows.get(abbr)
                return jsxs('tr', {
                  onClick: () => openTeam(abbr),
                  children: [
                    jsx('td', { children: jsxs('span', { className: 'nhl-compare-team', children: [jsx(TeamMark, { abbr, size: 'sm' }), jsx('strong', { children: abbr }), abbr === prefs.defaultTeam ? jsx(BookmarkFilled, { className: 'size-3 text-(--ui-accent)' }) : null] }) }),
                    jsx('td', { children: record(row) }),
                    jsx('td', { children: jsx('strong', { children: row?.points ?? '—' }) }),
                    jsx('td', { children: row?.pointPctg != null ? row.pointPctg.toFixed(3).replace(/^0/, '') : '—' }),
                    jsx('td', { children: row?.goalFor ?? '—' }),
                    jsx('td', { children: row?.goalAgainst ?? '—' }),
                    jsx('td', { className: row?.goalDifferential > 0 ? 'text-(--ui-accent)' : '', children: row?.goalDifferential != null ? `${row.goalDifferential > 0 ? '+' : ''}${row.goalDifferential}` : '—' }),
                    jsx('td', { children: row ? `${row.l10Wins || 0}-${row.l10Losses || 0}-${row.l10OtLosses || 0}` : '—' }),
                    jsx('td', { children: row?.streakCode ? `${row.streakCode}${row.streakCount || ''}` : '—' })
                  ]
                }, abbr)
              })
            })
          ]
        })
      }),
      jsx('p', { className: 'nhl-table-note', children: 'Click a team row to open its tab. Standings refresh automatically from the official NHL API.' })
    ]
  })
}

function SecondaryShortcuts() {
  const prefs = useNhlPreferences()
  if (!prefs.secondaryTeams.length) return null
  return jsxs('div', {
    className: 'nhl-shortcuts',
    children: [jsx('span', { children: 'Following' }), ...prefs.secondaryTeams.map(abbr => jsxs('button', { onClick: () => openTeam(abbr), type: 'button', children: [jsx(TeamMark, { abbr, size: 'xs' }), abbr] }, abbr))]
  })
}

function NhlWorkspace({ compact = false }) {
  const prefs = useNhlPreferences()
  const [pickerOpen, setPickerOpen] = useState(false)
  const [settingsOpen, setSettingsOpen] = useState(false)
  const [selectedPlayer, setSelectedPlayer] = useState(null)
  const [mySportsOpen, setMySportsOpen] = useState(false)
  const [playerSearchOpen, setPlayerSearchOpen] = useState(false)
  const standingsQuery = useStandings()
  const scoresQuery = useScores()
  const scheduleQuery = useSchedule(prefs.activeTeam)
  const nhlEspnTeamId = providerTeamId('nhl', prefs.activeTeam, 'espn')
  const rosterQuery = useGenericRoster(NHL_ESPN_LEAGUE, nhlEspnTeamId)
  const privateStatsSupported = typeof host.fetchPrivateData === 'function'
  const statsQuery = usePrivateNhlStats(prefs.activeTeam)
  const newsQuery = useNews()
  const tradesQuery = useTrades(!compact && prefs.section === 'trades')

  const standings = standingsQuery.data
  const scores = scoresQuery.data
  const rawSchedule = scheduleQuery.data
  const reconciledGames = reconcileEventsById(rawSchedule?.events || [], scores?.events || [], prefs.activeTeam)
  const filteredGames = reconciledGames.filter(game => prefs.showPreseason || game.seasonType !== 1)
  const schedule = rawSchedule ? { ...rawSchedule, events: filteredGames, games: filteredGames } : rawSchedule
  const news = newsQuery.data
  const row = (standings?.standings || []).find(item => standingsTeam(item) === prefs.activeTeam)
  const activeScore = filteredGames.find(game => gameIsLive(game))
  const visibleSchedule = filteredGames
  const nextGame = visibleSchedule.find(game => game.phase === 'scheduled')
  const isLoading = standingsQuery.isLoading || scheduleQuery.isLoading
  const hasError = standingsQuery.isError && scheduleQuery.isError && scoresQuery.isError
  const sections = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'games', label: 'Games', icon: Clock },
    { id: 'news', label: 'News', icon: FileText },
    { id: 'trades', label: 'Trades', icon: SlidersHorizontal },
    { id: 'roster', label: 'Roster', icon: Users },
    ...(prefs.comparison ? [{ id: 'compare', label: 'Compare', icon: BarChart3 }] : [])
  ]

  const refresh = () => {
    haptic('tap')
    queryClient.invalidateQueries({ queryKey: [ID] })
    host.notify({ kind: 'info', message: 'Refreshing SportTracker feeds…' })
  }

  if (compact) {
    return jsxs('div', {
      className: cn('nhl-center nhl-pane', prefs.dense && 'is-dense'),
      children: [
        jsx(PluginStyles, {}),
        jsxs('header', {
          className: 'nhl-pane-header',
          children: [
            jsxs('button', { className: 'nhl-brand', onClick: () => host.navigate(ROUTE), type: 'button', children: [jsx(Activity, { className: 'size-4 text-(--ui-accent)' }), jsx('strong', { children: 'SportTracker' })] }),
            jsx(IconButton, { label: 'Refresh NHL data', onClick: refresh, children: jsx(RefreshCw, { className: cn('size-3.5', scoresQuery.isFetching && 'animate-spin') }) }),
            jsx(IconButton, { label: 'NHL Center settings', onClick: () => setSettingsOpen(true), children: jsx(Settings, { className: 'size-3.5' }) })
          ]
        }),
        jsx(SportSwitcher, { compact: true, onOpenMySports: () => setMySportsOpen(true), onOpenPlayerSearch: () => setPlayerSearchOpen(true) }),
        jsx(TeamTabs, { onSearch: () => setPickerOpen(true) }),
        jsx(ScrollArea, {
          className: 'min-h-0 flex-1',
          children: jsxs('div', {
            className: 'nhl-pane-body',
            children: [
              hasError ? jsx(DataError, { onRetry: refresh }) : null,
              !hasError && isLoading ? jsxs('div', { className: 'space-y-2', children: [jsx(LoadingBlock, {}), jsx(LoadingBlock, {}), jsx(LoadingBlock, {})] }) : null,
              !hasError && !isLoading
                ? jsxs('div', {
                    className: 'space-y-3',
                    children: [
                      jsx(CompactTeamHeader, { abbr: prefs.activeTeam, nextGame, row, liveGame: activeScore }),
                      jsx(CompactScorePulse, { abbr: prefs.activeTeam, schedule, scores }),
                      jsx(CompactNews, { abbr: prefs.activeTeam, news }),
                      jsx(Button, { className: 'w-full', onClick: () => host.navigate(ROUTE), variant: 'outline', children: jsxs('span', { className: 'flex items-center gap-1.5', children: ['Open full SportTracker workspace', jsx(ArrowUpRight, { className: 'size-3.5' })] }) })
                    ]
                  })
                : null
            ]
          })
        }),
        jsx(TeamPickerDialog, { onOpenChange: setPickerOpen, open: pickerOpen }),
        jsx(SettingsDialog, { onOpenChange: setSettingsOpen, open: settingsOpen }),
        jsx(MySportsDialog, { onOpenChange: setMySportsOpen, open: mySportsOpen }),
        jsx(PlayerSearchDialog, { onOpenChange: setPlayerSearchOpen, open: playerSearchOpen })
      ]
    })
  }

  let content = null
  if (hasError) content = jsx(DataError, { onRetry: refresh })
  else if (isLoading) content = jsxs('div', { className: 'space-y-3', children: [jsx(LoadingBlock, { className: 'h-28' }), jsx(LoadingBlock, { className: 'h-56' }), jsx(LoadingBlock, { className: 'h-56' })] })
  else if (prefs.section === 'overview') content = jsx(OverviewSection, { abbr: prefs.activeTeam, news, onSelectPlayer: setSelectedPlayer, roster: rosterQuery.data, row, schedule, scores, stats: statsQuery.data, statsAuthoritative: privateStatsSupported })
  else if (prefs.section === 'games') content = jsx(GamesSection, { abbr: prefs.activeTeam, schedule, scores })
  else if (prefs.section === 'news') content = newsQuery.isError ? jsx(DataError, { onRetry: refresh }) : jsx(NewsSection, { abbr: prefs.activeTeam, news })
  else if (prefs.section === 'trades') content = jsx(TradeSection, { abbr: prefs.activeTeam, news, query: tradesQuery })
  else if (prefs.section === 'roster' && rosterQuery.isLoading) content = jsxs('div', { className: 'space-y-3', children: [jsx(LoadingBlock, { className: 'h-24' }), jsx(LoadingBlock, { className: 'h-56' })] })
  else if (prefs.section === 'roster' && rosterQuery.isError) content = jsx(DataError, { onRetry: refresh })
  else if (prefs.section === 'roster') content = jsx(GenericRoster, { data: rosterQuery.data, league: NHL_ESPN_LEAGUE, onSelectPlayer: setSelectedPlayer })
  else if (prefs.section === 'compare') content = jsx(CompareSection, { standings })

  return jsxs('div', {
    className: cn('nhl-center nhl-page', prefs.dense && 'is-dense'),
    children: [
      jsx(PluginStyles, {}),
      jsxs('header', {
        className: 'nhl-topbar',
        children: [
          jsxs('div', {
            className: 'nhl-title',
            children: [jsx('span', { className: 'nhl-brand-icon', children: jsx(Activity, { className: 'size-5' }) }), jsxs('span', { children: [jsx('strong', { children: 'SportTracker' }), jsx('small', { children: 'Live NHL intelligence' })] })]
          }),
          jsxs('div', {
            className: 'nhl-top-actions',
            children: [
              jsxs('label', {
                className: 'nhl-compare-toggle',
                children: [jsx(BarChart3, { className: 'size-3.5' }), jsx('span', { children: 'Compare' }), jsx(Switch, { checked: prefs.comparison, onCheckedChange: checked => setPrefs({ comparison: checked, section: checked ? 'compare' : prefs.section === 'compare' ? 'overview' : prefs.section }) })]
              }),
              jsx(Button, { onClick: () => setPickerOpen(true), size: 'sm', variant: 'outline', children: jsxs('span', { className: 'flex items-center gap-1.5', children: [jsx(Search, { className: 'size-3.5' }), 'Find team'] }) }),
              jsx(IconButton, { label: 'Refresh NHL data', onClick: refresh, children: jsx(RefreshCw, { className: cn('size-3.5', scoresQuery.isFetching && 'animate-spin') }) }),
              jsx(IconButton, { label: 'NHL Center settings', onClick: () => setSettingsOpen(true), children: jsx(Settings, { className: 'size-3.5' }) })
            ]
          })
        ]
      }),
      jsx(SportSwitcher, { onOpenMySports: () => setMySportsOpen(true), onOpenPlayerSearch: () => setPlayerSearchOpen(true) }),
      jsx(TeamTabs, { onSearch: () => setPickerOpen(true) }),
      jsx(SecondaryShortcuts, {}),
      jsx(LeagueTicker, { activeTeam: prefs.activeTeam, scores }),
      jsx(FollowedScoreboard, { league: LEAGUE_ADAPTERS.nhl }),
      jsx(TeamHero, { abbr: prefs.activeTeam, liveGame: activeScore, nextGame, row }),
      jsxs('div', {
        className: 'nhl-viewbar',
        children: [
          jsx(SegmentedControl, { className: 'nhl-segments', onChange: section => setPrefs({ section }), options: sections, value: sections.some(item => item.id === prefs.section) ? prefs.section : 'overview' }),
          jsx('span', { className: 'nhl-updated', children: scoresQuery.dataUpdatedAt ? `Updated ${fromNow(scoresQuery.dataUpdatedAt)}` : 'Connecting to NHL…' })
        ]
      }),
      jsx(ScrollArea, { className: 'min-h-0 flex-1', children: jsx('main', { className: 'nhl-content', children: content }) }),
      jsx(TeamPickerDialog, { onOpenChange: setPickerOpen, open: pickerOpen }),
      jsx(SettingsDialog, { onOpenChange: setSettingsOpen, open: settingsOpen }),
      jsx(PlayerProfileDialog, { onOpenChange: next => { if (!next) setSelectedPlayer(null) }, open: Boolean(selectedPlayer), selection: selectedPlayer }),
      jsx(MySportsDialog, { onOpenChange: setMySportsOpen, open: mySportsOpen }),
      jsx(PlayerSearchDialog, { onOpenChange: setPlayerSearchOpen, open: playerSearchOpen })
    ]
  })
}

function CompactTeamHeader({ abbr, row, nextGame, liveGame }) {
  const game = liveGame || nextGame
  const divisionRank = row?.divisionSequence ? ` · #${row.divisionSequence} ${TEAM_BY_ABBR[abbr].division}` : ''
  return jsxs('section', {
    className: 'nhl-compact-team',
    children: [
      jsx(TeamMark, { abbr, size: 'lg' }),
      jsxs('div', {
        className: 'min-w-0',
        children: [jsx('strong', { className: 'block truncate', children: TEAM_BY_ABBR[abbr].name }), jsx('span', { className: 'nhl-muted', children: `${record(row)} · ${row?.points ?? '—'} PTS${divisionRank}` })]
      }),
      gameIsLive(game) ? jsx('span', { className: 'nhl-live-pill ml-auto', children: '● LIVE' }) : null
    ]
  })
}

function CompactScorePulse({ abbr, schedule, scores }) {
  const games = schedule?.games || []
  const live = games.find(game => gameHasTeam(game, abbr) && gameIsLive(game))
  const next = games.find(game => game.phase === 'scheduled')
  const recent = games.filter(gameIsFinal).slice(-2).reverse()
  if (live) return jsx(MiniGameCard, { focusTeam: abbr, game: live })
  return jsxs('section', {
    className: 'nhl-pane-card',
    children: [
      jsx(SectionHeader, { icon: Clock, title: 'Game pulse', action: jsx('button', { className: 'nhl-link', onClick: () => { setPrefs({ section: 'games' }); host.navigate(ROUTE) }, type: 'button', children: 'Schedule' }) }),
      next ? jsx(ScheduleRow, { abbr, game: next }) : jsx('p', { className: 'nhl-muted px-2 pb-2', children: 'No upcoming game listed.' }),
      recent.map(game => jsx(ScheduleRow, { abbr, game }, game.id))
    ]
  })
}

function CompactNews({ abbr, news }) {
  const nonTradeStories = (news?.items || []).filter(story => !storyIsTradeRelated(story))
  const teamStories = nonTradeStories.filter(story => storyMatchesTeam(story, abbr))
  const stories = teamStories.slice(0, 4)
  return jsxs('section', {
    className: 'nhl-pane-card',
    children: [
      jsx(SectionHeader, { icon: FileText, title: `${abbr} news`, action: jsx('button', { className: 'nhl-link', onClick: () => { setPrefs({ section: 'news' }); host.navigate(ROUTE) }, type: 'button', children: 'More' }) }),
      stories.length
        ? jsx('div', {
            className: 'nhl-compact-news',
            children: stories.map(story => jsxs('button', {
              onClick: () => openExternal(storyUrl(story)),
              type: 'button',
              children: [jsx(StoryVisual, { compact: true, story }), jsxs('span', { className: 'min-w-0', children: [jsx('strong', { children: story.headline || story.title }), jsx('small', { children: `${storySource(story)} · ${story.contentDate ? fromNow(story.contentDate) : 'Latest'}` })] })]
            }, story._entityId || story.slug))
          })
        : jsx('p', { className: 'nhl-muted px-3 pb-3', children: 'No current stories.' })
    ]
  })
}

function StatusChip() {
  const prefs = useNhlPreferences()
  const scoresQuery = useScores()
  const scores = scoresQuery.data
  const game = (scores?.games || []).find(item => gameHasTeam(item, prefs.defaultTeam) && gameIsLive(item))
    || (scores?.games || []).find(item => gameHasTeam(item, prefs.defaultTeam))
  let detail = 'NHL'
  if (game) {
    const opponent = gameOpponent(game, prefs.defaultTeam)?.abbrev || 'TBD'
    detail = gameIsLive(game) ? `${prefs.defaultTeam} ${gameTime(game)}` : `${prefs.defaultTeam} ${gameSide(game, prefs.defaultTeam)} ${opponent}`
  }
  return jsx(Tip, {
    label: gameIsLive(game) ? 'Live game — open NHL Center' : 'Open NHL Center',
    children: jsxs('button', {
      className: cn('nhl-status-chip', gameIsLive(game) && 'is-live'),
      onClick: () => { haptic('tap'); host.navigate(ROUTE) },
      type: 'button',
      children: [jsx(Activity, { className: 'size-3' }), jsx('span', { children: detail })]
    })
  })
}

const CSS_EXTRA = `
.nhl-game-card{display:flex;flex-direction:column;gap:7px;border:1px solid var(--ui-stroke-secondary);border-radius:9px;background:var(--ui-bg-secondary);padding:10px 11px;color:inherit;font:inherit;text-align:left;cursor:pointer;transition:border-color .15s,background .15s,transform .15s,box-shadow .15s}
.nhl-game-card:hover{border-color:color-mix(in srgb,var(--ui-accent) 55%,var(--ui-stroke-secondary));background:color-mix(in srgb,var(--ui-accent) 6%,var(--ui-bg-secondary));transform:translateY(-1px)}
.nhl-game-card:focus-visible{outline:2px solid var(--ui-accent);outline-offset:2px}
.nhl-game-card.is-live{border-color:color-mix(in srgb,var(--ui-danger) 50%,var(--ui-stroke-secondary));box-shadow:0 0 0 1px color-mix(in srgb,var(--ui-danger) 22%,transparent)}
.nhl-game-meta{display:flex;align-items:center;justify-content:space-between;gap:8px}
.nhl-score-row{display:flex;align-items:center;gap:8px;font-size:11px}
.nhl-score-row strong{font-size:12px;font-weight:600;color:var(--ui-text-secondary)}
.nhl-score-row strong.text-foreground,.nhl-score-row.is-winner strong{color:var(--ui-text-primary);font-weight:700}
.nhl-score-row.is-loser strong{color:var(--ui-text-quaternary)}
.nhl-score{margin-left:auto;font-variant-numeric:tabular-nums;font-weight:700;font-size:14px;color:var(--ui-text-primary)}
.nhl-score-row.is-winner .nhl-score{color:var(--ui-accent)}
.nhl-live-pill{display:inline-flex;align-items:center;gap:5px;color:var(--ui-danger);font-weight:700;font-size:9px;letter-spacing:.06em}
.nhl-live-pill::before{content:'';width:7px;height:7px;border-radius:50%;background:var(--ui-danger);animation:nhl-pulse 1.4s ease-in-out infinite}
@keyframes nhl-pulse{0%{box-shadow:0 0 0 0 color-mix(in srgb,var(--ui-danger) 60%,transparent)}70%{box-shadow:0 0 0 6px transparent}100%{box-shadow:0 0 0 0 transparent}}
.sport-score-tile,.sport-game-card,.sport-story,.sport-player-button,.nhl-team-tab,.sport-team-tab,.nhl-tab-close,.sport-switch,.nhl-status-chip:focus-visible{outline:2px solid var(--ui-accent);outline-offset:2px}
.sport-score-tile:focus-visible,.sport-game-card:focus-visible,.sport-story:focus-visible,.sport-player-button:focus-visible{outline:2px solid var(--ui-accent);outline-offset:2px}
.nhl-team-tab,.sport-team-tab{min-height:36px;gap:7px;padding-inline:10px}
.sport-team-tab{min-height:38px}
.sport-switch{min-height:30px;padding-inline:10px}
.nhl-feed-banner{display:flex;gap:12px;align-items:flex-start;border:1px solid color-mix(in srgb,var(--ui-accent) 35%,var(--ui-stroke-secondary));border-radius:10px;background:color-mix(in srgb,var(--ui-accent) 7%,var(--ui-bg-secondary));padding:12px 14px}
.nhl-feed-banner strong{font-size:13px;color:var(--ui-text-primary)}
.nhl-feed-banner small{color:var(--ui-text-tertiary);font-size:10px;line-height:1.4}
.nhl-source-toggle,.nhl-source-add{min-height:26px;border-radius:6px}
.nhl-banner-cta{background:var(--ui-accent);color:var(--ui-bg-primary)}
.nhl-banner-cta:hover{background:color-mix(in srgb,var(--ui-accent) 88%,black)}
.trade-team-divider{height:1px;margin:14px 0;border:0;background:var(--ui-stroke-secondary)}
.sport-news-copy{margin-left:auto;display:inline-flex;align-items:center;gap:4px;border-radius:6px;padding:4px 7px;color:var(--ui-text-quaternary);transition:background .15s,color .15s}
.sport-news-copy:hover{background:var(--chrome-action-hover);color:var(--ui-text-primary)}
.sport-news-copy:focus-visible{outline:2px solid var(--ui-accent);outline-offset:2px}
.sport-story{position:relative}
.sport-story-actions{position:absolute;top:8px;right:8px;display:flex;gap:4px;opacity:0;transition:opacity .15s}
.sport-story:hover .sport-story-actions,.sport-story:focus-within .sport-story-actions{opacity:1}
.sport-score-card{display:flex;flex-direction:column;gap:7px;border:1px solid var(--ui-stroke-secondary);border-radius:9px;background:var(--ui-bg-secondary);padding:9px 10px;cursor:pointer;color:inherit;font:inherit;text-align:left;transition:border-color .15s,background .15s,transform .15s}
.sport-score-card:hover{border-color:color-mix(in srgb,var(--ui-accent) 55%,var(--ui-stroke-secondary));background:color-mix(in srgb,var(--ui-accent) 6%,var(--ui-bg-secondary));transform:translateY(-1px)}
.sport-score-card:focus-visible{outline:2px solid var(--ui-accent);outline-offset:2px}
.sport-score-card.is-live{border-color:color-mix(in srgb,var(--ui-danger) 50%,var(--ui-stroke-secondary));box-shadow:0 0 0 1px color-mix(in srgb,var(--ui-danger) 22%,transparent)}
.sport-score-card-meta{display:flex;align-items:center;justify-content:space-between;gap:8px}
.sport-score-card-row{display:flex;align-items:center;gap:7px;font-size:11px}
.sport-score-card-row strong{font-size:12px;font-weight:700;color:var(--ui-text-primary)}
.sport-score-card .nhl-score{margin-left:auto;font-variant-numeric:tabular-nums;font-weight:700;font-size:14px;color:var(--ui-text-primary)}
.sport-score-card-row.is-winner strong,.sport-score-card-row.is-winner .nhl-score{color:var(--ui-accent)}
.sport-score-card-row.is-loser strong{color:var(--ui-text-quaternary)}
.followed-strip{display:flex;flex-direction:column;gap:8px;border:1px solid var(--ui-stroke-secondary);border-radius:11px;background:var(--ui-bg-secondary);padding:12px 14px}
.followed-strip-head{display:flex;align-items:baseline;justify-content:space-between;gap:12px}
.followed-strip-head h4{margin:0;color:var(--ui-text-primary);font-size:11px;font-weight:650}
.followed-strip-head small{color:var(--ui-text-tertiary);font-size:9px}
.followed-strip-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(190px,1fr));gap:8px}
.my-sports-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:10px;padding:14px}
.my-sports-card{display:flex;flex-direction:column;gap:8px;border:1px solid var(--ui-stroke-secondary);border-radius:10px;background:var(--ui-bg-primary);padding:11px;cursor:pointer;color:inherit;font:inherit;text-align:left;transition:border-color .15s,background .15s}
.my-sports-card:hover{border-color:color-mix(in srgb,var(--ui-accent) 55%,var(--ui-stroke-secondary));background:color-mix(in srgb,var(--ui-accent) 6%,var(--ui-bg-secondary))}
.my-sports-card:focus-visible{outline:2px solid var(--ui-accent);outline-offset:2px}
.my-sports-card-head{display:flex;align-items:center;gap:9px}
.my-sports-card-head strong{font-size:12px}
.my-sports-card-row{display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:10px;color:var(--ui-text-tertiary)}
.my-sports-card-row b{font-variant-numeric:tabular-nums;color:var(--ui-text-primary);font-size:11px}
.my-sports-league{display:flex;align-items:center;gap:5px;font-size:10px;color:var(--ui-text-secondary)}
.my-sports-empty{display:flex;flex-direction:column;align-items:center;gap:10px;padding:32px 16px;text-align:center}
.player-search-input{width:100%}
.player-search-results{display:flex;flex-direction:column;gap:6px;margin-top:10px;max-height:340px;overflow-y:auto}
.player-search-row{display:flex;align-items:center;gap:10px;border:1px solid var(--ui-stroke-secondary);border-radius:8px;background:var(--ui-bg-primary);padding:8px 10px;cursor:pointer;color:inherit;font:inherit;text-align:left;transition:border-color .15s,background .15s}
.player-search-row:hover{border-color:color-mix(in srgb,var(--ui-accent) 55%,var(--ui-stroke-secondary));background:color-mix(in srgb,var(--ui-accent) 7%,var(--ui-bg-primary))}
.player-search-row:focus-visible{outline:2px solid var(--ui-accent);outline-offset:2px}
.leaderboard-list{display:flex;flex-direction:column;gap:6px}
.leaderboard-row{display:flex;align-items:center;gap:9px;border:1px solid var(--ui-stroke-secondary);border-radius:7px;padding:8px 10px}
.leaderboard-row .leaderboard-rank{width:20px;text-align:center;color:var(--ui-text-tertiary);font-variant-numeric:tabular-nums;font-weight:700}
.leaderboard-row strong{font-size:11px}
.leaderboard-row .leaderboard-stat{margin-left:auto;font-variant-numeric:tabular-nums;font-weight:700;color:var(--ui-accent)}
.sport-record-strip strong{color:var(--ui-accent)}
@media(max-width:620px){.followed-strip-grid{grid-template-columns:1fr}.my-sports-grid{grid-template-columns:1fr}}
.sport-score-card{display:flex;flex-direction:column;gap:6px;border:1px solid var(--ui-stroke-secondary);border-radius:10px;background:var(--ui-bg-secondary);padding:10px 11px;text-align:left;transition:border-color .15s ease,background .15s ease}
.sport-score-card:hover{border-color:var(--ui-accent);background:color-mix(in srgb,var(--ui-accent) 5%,var(--ui-bg-secondary))}
.sport-score-card.is-live{border-color:color-mix(in srgb,var(--ui-live,#22c55e) 55%,var(--ui-stroke-secondary));box-shadow:0 0 0 1px color-mix(in srgb,var(--ui-live,#22c55e) 35%,transparent)}
.sport-score-card-meta{display:flex;align-items:center;justify-content:space-between;color:var(--ui-text-tertiary);font-size:10px;font-weight:600;letter-spacing:.02em;text-transform:uppercase}
.sport-score-card-row{display:flex;align-items:center;gap:8px}
.sport-score-card-row strong{font-size:12px;color:var(--ui-text-primary)}
.sport-score-card-row .nhl-score{margin-left:auto;font-variant-numeric:tabular-nums;font-weight:700;color:var(--ui-text-primary)}
.sport-score-card-row.is-winner strong{color:var(--ui-accent)}
.sport-score-card-row.is-winner .nhl-score{color:var(--ui-accent)}
.sport-score-card-row.is-loser{opacity:.55}
.followed-notify{display:inline-flex;align-items:center;gap:6px;margin-left:auto;color:var(--ui-text-tertiary);font-size:11px;font-weight:600;cursor:pointer}
.followed-notify span{white-space:nowrap}
.my-sports-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:10px;padding:4px 16px 18px}
.my-sports-card{display:flex;flex-direction:column;gap:9px;border:1px solid var(--ui-stroke-secondary);border-radius:11px;background:var(--ui-bg-secondary);padding:13px;text-align:left;transition:border-color .15s ease,background .15s ease}
.my-sports-card:hover{border-color:var(--ui-accent);background:color-mix(in srgb,var(--ui-accent) 5%,var(--ui-bg-secondary))}
.my-sports-card.is-live{border-color:color-mix(in srgb,var(--ui-live,#22c55e) 55%,var(--ui-stroke-secondary));box-shadow:0 0 0 1px color-mix(in srgb,var(--ui-live,#22c55e) 35%,transparent)}
.my-sports-card-head{display:flex;align-items:center;gap:9px}
.my-sports-card-head strong{font-size:13px;color:var(--ui-text-primary);line-height:1.2}
.my-sports-league{display:inline-flex;align-items:center;gap:4px;color:var(--ui-text-tertiary);font-size:11px;font-weight:600}
.my-sports-card-row{display:flex;align-items:baseline;justify-content:space-between;gap:8px;border-top:1px solid var(--ui-stroke-secondary);padding-top:8px;color:var(--ui-text-tertiary);font-size:11px}
.my-sports-card-row b{color:var(--ui-text-primary);font-variant-numeric:tabular-nums}
.my-sports-empty{display:flex;flex-direction:column;align-items:center;gap:7px;padding:48px 24px;text-align:center;color:var(--ui-text-tertiary)}
.player-search-input{margin-top:5px}
.player-search-results{display:flex;flex-direction:column;gap:6px;max-height:340px;overflow-y:auto;margin-top:4px}
.player-search-row{display:flex;flex-direction:column;align-items:flex-start;gap:2px;border:1px solid var(--ui-stroke-secondary);border-radius:8px;background:var(--ui-bg-secondary);padding:9px 11px;text-align:left}
.player-search-row:hover{border-color:var(--ui-accent);background:color-mix(in srgb,var(--ui-accent) 6%,var(--ui-bg-secondary))}
.player-search-row strong{font-size:13px;color:var(--ui-text-primary)}
.player-search-row small{color:var(--ui-text-tertiary);font-size:11px}
.player-search-row .my-sports-league{margin-top:3px}
`

const CSS = `
.nhl-center{--nhl-gap:14px;height:100%;min-height:0;color:var(--ui-text-primary);font-size:12px}.nhl-center *{box-sizing:border-box}.nhl-center button{font:inherit}.nhl-center.is-dense{--nhl-gap:9px}.nhl-page{display:flex;flex-direction:column;overflow:hidden}.nhl-muted,.nhl-center small{color:var(--ui-text-tertiary)}.nhl-icon-button{display:inline-flex;height:28px;width:28px;flex:none;align-items:center;justify-content:center;border-radius:5px;color:var(--ui-text-tertiary);transition:background .15s,color .15s}.nhl-icon-button:hover{background:var(--chrome-action-hover);color:var(--ui-text-primary)}.nhl-topbar{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:12px 18px 9px}.nhl-title,.nhl-top-actions,.nhl-brand,.nhl-compare-toggle{display:flex;align-items:center}.nhl-title{gap:9px}.nhl-title>span:last-child{display:flex;flex-direction:column}.nhl-title strong{font-size:14px}.nhl-title small{font-size:10px;letter-spacing:.04em;text-transform:uppercase}.nhl-brand-icon{display:flex;height:30px;width:30px;align-items:center;justify-content:center;border:1px solid var(--ui-stroke-secondary);border-radius:8px;background:var(--ui-bg-secondary);color:var(--ui-accent)}.nhl-top-actions{gap:6px}.nhl-compare-toggle{gap:6px;margin-right:4px;color:var(--ui-text-secondary)}.nhl-tabs-shell{display:flex;min-height:35px;align-items:end;border-bottom:1px solid var(--ui-stroke-secondary);padding:0 14px}.nhl-team-tabs{display:flex;min-width:0;flex:1;gap:2px;overflow-x:auto}.nhl-team-tab{display:flex;height:34px;flex:none;align-items:center;gap:6px;border-bottom:2px solid transparent;padding:0 9px;color:var(--ui-text-tertiary);transition:background .15s,color .15s}.nhl-team-tab:hover{background:var(--chrome-action-hover);color:var(--ui-text-primary)}.nhl-team-tab.is-active{border-bottom-color:var(--ui-accent);color:var(--ui-text-primary)}.nhl-tab-close{display:flex;border-radius:3px;padding:2px}.nhl-tab-close:hover{background:var(--ui-bg-tertiary)}.nhl-team-mark{display:inline-flex;flex:none;align-items:center;justify-content:center;border:1px solid var(--ui-stroke-secondary);border-radius:50%;background:var(--ui-bg-secondary);overflow:hidden}.nhl-team-mark img{height:78%;width:78%;object-fit:contain}.nhl-team-mark-xs{height:18px;width:18px}.nhl-team-mark-sm{height:25px;width:25px}.nhl-team-mark-md{height:34px;width:34px}.nhl-team-mark-lg{height:48px;width:48px}.nhl-team-mark-xl{height:72px;width:72px}.nhl-shortcuts{display:flex;align-items:center;gap:5px;padding:6px 18px 0;color:var(--ui-text-quaternary);font-size:10px;text-transform:uppercase;letter-spacing:.05em}.nhl-shortcuts button{display:flex;align-items:center;gap:4px;border-radius:999px;padding:3px 7px;background:var(--ui-bg-secondary);color:var(--ui-text-secondary)}.nhl-shortcuts button:hover{color:var(--ui-text-primary)}.nhl-ticker{padding:9px 18px 0}.nhl-section-label{display:flex;align-items:center;gap:5px;margin-bottom:5px;color:var(--ui-text-quaternary);font-size:10px;font-weight:600;text-transform:uppercase;letter-spacing:.06em}.nhl-ticker-scroll{display:flex;gap:7px;overflow-x:auto;padding-bottom:3px}.nhl-game-card{display:flex;min-width:170px;flex-direction:column;gap:5px;border:1px solid var(--ui-stroke-secondary);border-radius:7px;background:var(--ui-bg-secondary);padding:9px;text-align:left;transition:border-color .15s,background .15s}.nhl-game-card:hover{border-color:var(--ui-accent);background:var(--chrome-action-hover)}.nhl-game-card.is-live{border-color:var(--ui-accent)}.nhl-game-card-compact{min-width:156px;padding:7px}.nhl-game-meta,.nhl-game-footer,.nhl-score-row{display:flex;align-items:center}.nhl-game-meta,.nhl-game-footer{justify-content:space-between;color:var(--ui-text-tertiary);font-size:10px}.nhl-score-row{gap:6px}.nhl-score-row strong{font-size:11px;color:var(--ui-text-secondary)}.nhl-score{margin-left:auto;font-size:14px;font-weight:700}.nhl-live-pill{display:inline-flex;align-items:center;border-radius:999px;background:color-mix(in srgb,var(--ui-accent) 16%,transparent);padding:2px 6px;color:var(--ui-accent);font-size:9px;font-weight:700;letter-spacing:.04em}.nhl-hero{display:flex;align-items:center;justify-content:space-between;gap:22px;margin:12px 18px 0;border:1px solid var(--ui-stroke-secondary);border-radius:10px;background:linear-gradient(120deg,var(--ui-bg-secondary),color-mix(in srgb,var(--ui-accent) 8%,var(--ui-bg-secondary)));padding:16px 18px}.nhl-hero-team{display:flex;min-width:0;align-items:center;gap:14px}.nhl-kicker{display:block;color:var(--ui-text-quaternary);font-size:9px;font-weight:700;letter-spacing:.08em;text-transform:uppercase}.nhl-hero h1{margin:1px 0 5px;font-size:21px;line-height:1.1}.nhl-hero-record{display:flex;align-items:center;gap:7px;color:var(--ui-text-tertiary)}.nhl-hero-record strong{font-size:14px;color:var(--ui-text-primary)}.nhl-hero-record span+span:before{content:'·';margin-right:7px}.nhl-next-game{display:flex;min-width:210px;align-items:center;justify-content:space-between;gap:14px;border:1px solid var(--ui-stroke-secondary);border-radius:7px;background:var(--ui-bg-primary);padding:10px 12px;text-align:left}.nhl-next-game:hover,.nhl-next-game.is-live{border-color:var(--ui-accent)}.nhl-next-game span{display:flex;flex-direction:column}.nhl-next-game small{font-size:9px;letter-spacing:.05em}.nhl-next-game strong{font-size:13px}.nhl-viewbar{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:10px 18px 8px}.nhl-segments{max-width:100%;overflow-x:auto}.nhl-updated{color:var(--ui-text-quaternary);font-size:10px}.nhl-content{margin:0 auto;width:100%;max-width:1320px;padding:2px 18px 24px}.nhl-dashboard-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:var(--nhl-gap)}.nhl-card{min-width:0;border:1px solid var(--ui-stroke-secondary);border-radius:8px;background:var(--ui-bg-secondary);padding:12px}.nhl-card-span-2{grid-column:span 2}.nhl-section-header{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:10px}.nhl-section-header h2{display:flex;align-items:center;gap:6px;margin:0;font-size:12px;font-weight:650}.nhl-link{display:inline-flex;align-items:center;gap:3px;color:var(--ui-accent);font-size:10px}.nhl-link:hover{text-decoration:underline}.nhl-game-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:8px}.nhl-game-grid .nhl-game-card{min-width:0}.nhl-stat-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px}.nhl-stat-card{display:flex;min-height:70px;flex-direction:column;justify-content:center;border:1px solid var(--ui-stroke-secondary);border-radius:6px;padding:8px}.nhl-stat-card>span{color:var(--ui-text-tertiary);font-size:9px;text-transform:uppercase;letter-spacing:.05em}.nhl-stat-card strong{font-size:18px}.nhl-stat-card small{font-size:9px}.nhl-leaders{display:flex;flex-direction:column}.nhl-leader-row{display:flex;align-items:center;gap:8px;border-top:1px solid var(--ui-stroke-secondary);padding:5px 2px}.nhl-leader-row:first-child{border-top:0}.nhl-leader-row img{height:30px;width:30px;border-radius:50%;background:var(--ui-bg-tertiary);object-fit:cover}.nhl-leader-row small{font-size:9px}.nhl-rank{width:12px;color:var(--ui-text-quaternary);text-align:center}.nhl-news-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:10px}.nhl-news-grid.is-compact{grid-template-columns:repeat(auto-fit,minmax(190px,1fr))}.nhl-story{display:flex;min-height:250px;cursor:pointer;flex-direction:column;overflow:hidden;border:1px solid var(--ui-stroke-secondary);border-radius:7px;background:var(--ui-bg-primary);transition:border-color .15s,transform .15s}.nhl-story:hover{border-color:var(--ui-accent);transform:translateY(-1px)}.nhl-story>img,.nhl-story-placeholder{height:112px;width:100%;object-fit:cover;background:var(--ui-bg-tertiary)}.nhl-story-placeholder{display:flex;align-items:center;justify-content:center;color:var(--ui-text-quaternary)}.nhl-story-body{display:flex;min-height:132px;flex:1;flex-direction:column;gap:7px;padding:10px}.nhl-story-meta{display:flex;align-items:center;justify-content:space-between;color:var(--ui-text-quaternary);font-size:9px}.nhl-story h3{display:-webkit-box;overflow:hidden;margin:0;font-size:12px;line-height:1.35;-webkit-box-orient:vertical;-webkit-line-clamp:3}.nhl-story p{display:-webkit-box;overflow:hidden;margin:0;color:var(--ui-text-tertiary);font-size:10px;line-height:1.45;-webkit-box-orient:vertical;-webkit-line-clamp:4}.nhl-feed-banner{display:flex;align-items:center;gap:10px;border:1px solid var(--ui-stroke-secondary);border-radius:8px;background:var(--ui-bg-secondary);padding:11px 13px}.nhl-feed-banner>span{min-width:0;flex:1}.nhl-feed-banner small{display:block}.nhl-schedule-list{display:flex;flex-direction:column}.nhl-schedule-row{display:flex;align-items:center;gap:10px;border-top:1px solid var(--ui-stroke-secondary);padding:8px 4px}.nhl-schedule-row:first-child{border-top:0}.nhl-schedule-row:hover{background:var(--chrome-action-hover)}.nhl-date-box{display:flex;width:34px;flex:none;flex-direction:column;align-items:center;border-right:1px solid var(--ui-stroke-secondary)}.nhl-date-box strong{font-size:14px}.nhl-date-box small{font-size:8px;text-transform:uppercase}.nhl-roster-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:7px}.nhl-player-card{display:flex;align-items:center;gap:8px;border:1px solid var(--ui-stroke-secondary);border-radius:6px;padding:6px 8px}.nhl-player-card>img,.nhl-player-placeholder{height:38px;width:38px;flex:none;border-radius:50%;background:var(--ui-bg-tertiary);object-fit:cover}.nhl-player-card small{font-size:9px}.nhl-compare-table-wrap{overflow:auto}.nhl-compare-table{width:100%;border-collapse:collapse;white-space:nowrap}.nhl-compare-table th,.nhl-compare-table td{border-bottom:1px solid var(--ui-stroke-secondary);padding:9px 10px;text-align:right}.nhl-compare-table th{color:var(--ui-text-quaternary);font-size:9px;font-weight:600;text-transform:uppercase}.nhl-compare-table th:first-child,.nhl-compare-table td:first-child{text-align:left}.nhl-compare-table tbody tr{cursor:pointer}.nhl-compare-table tbody tr:hover{background:var(--chrome-action-hover)}.nhl-compare-team{display:flex;align-items:center;gap:7px}.nhl-table-note{margin:9px 2px 0;color:var(--ui-text-quaternary);font-size:9px}.nhl-empty{display:flex;min-height:150px;flex-direction:column;align-items:center;justify-content:center;gap:6px;text-align:center;color:var(--ui-text-secondary)}.nhl-empty>span{max-width:360px;color:var(--ui-text-tertiary)}.nhl-picker{display:flex;flex-direction:column}.nhl-search-field{display:flex;align-items:center;gap:6px;border:1px solid var(--ui-stroke-secondary);border-radius:6px;padding:0 8px;color:var(--ui-text-tertiary)}.nhl-search-field:focus-within{border-color:var(--ui-accent)}.nhl-search-field input{border:0;background:transparent;box-shadow:none}.nhl-team-picker-list{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:3px;padding-top:10px}.nhl-picker-row{display:grid;grid-template-columns:auto minmax(0,1fr) auto;align-items:center;gap:9px;border-radius:6px;padding:7px 9px}.nhl-picker-row:hover{background:var(--chrome-action-hover)}.nhl-setting-title{margin:0 0 2px;font-size:12px}.nhl-choice{display:flex;flex-direction:column;gap:7px}.nhl-choice-grid{display:grid;grid-template-columns:repeat(8,minmax(0,1fr));gap:4px}.nhl-choice-team{display:flex;min-width:0;flex-direction:column;align-items:center;gap:3px;border:1px solid var(--ui-stroke-secondary);border-radius:5px;padding:5px 2px;color:var(--ui-text-tertiary)}.nhl-choice-team:hover,.nhl-choice-team.is-selected{border-color:var(--ui-accent);color:var(--ui-text-primary)}.nhl-secondary-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:4px}.nhl-secondary-team{display:flex;min-width:0;align-items:center;gap:7px;border:1px solid var(--ui-stroke-secondary);border-radius:5px;padding:5px 7px;color:var(--ui-text-secondary)}.nhl-secondary-team:hover,.nhl-secondary-team.is-selected{border-color:var(--ui-accent);background:color-mix(in srgb,var(--ui-accent) 8%,transparent)}.nhl-setting-list{border:1px solid var(--ui-stroke-secondary);border-radius:7px}.nhl-setting-toggle{display:flex;align-items:center;justify-content:space-between;gap:15px;border-top:1px solid var(--ui-stroke-secondary);padding:10px 12px}.nhl-setting-toggle:first-child{border-top:0}.nhl-pane{display:flex;flex-direction:column;overflow:hidden}.nhl-pane-header{display:flex;height:36px;flex:none;align-items:center;gap:3px;border-bottom:1px solid var(--ui-stroke-secondary);padding:0 7px}.nhl-brand{min-width:0;flex:1;gap:6px}.nhl-pane .nhl-tabs-shell{padding:0 5px}.nhl-pane-body{padding:10px}.nhl-compact-team{display:flex;align-items:center;gap:9px}.nhl-pane-card{overflow:hidden;border:1px solid var(--ui-stroke-secondary);border-radius:7px;background:var(--ui-bg-secondary)}.nhl-pane-card .nhl-section-header{padding:9px 9px 0}.nhl-pane-card .nhl-schedule-row{padding:7px}.nhl-pane .nhl-schedule-row .nhl-date-box{display:none}.nhl-pane .nhl-schedule-row .nhl-team-mark{height:25px;width:25px}.nhl-compact-news{display:flex;flex-direction:column}.nhl-compact-news button{display:flex;gap:8px;border-top:1px solid var(--ui-stroke-secondary);padding:8px;text-align:left}.nhl-compact-news button:hover{background:var(--chrome-action-hover)}.nhl-compact-news img{height:42px;width:58px;flex:none;border-radius:4px;object-fit:cover}.nhl-compact-news strong{display:-webkit-box;overflow:hidden;font-size:10px;line-height:1.35;-webkit-box-orient:vertical;-webkit-line-clamp:2}.nhl-compact-news small{display:block;margin-top:3px;font-size:8px}.nhl-status-chip{display:inline-flex;height:100%;align-items:center;gap:4px;padding:0 6px;color:var(--ui-text-tertiary);font-size:10px}.nhl-status-chip:hover{background:var(--chrome-action-hover);color:var(--ui-text-primary)}.nhl-status-chip.is-live{color:var(--ui-accent)}
.nhl-source-list{display:flex;flex-wrap:wrap;justify-content:flex-end;gap:5px;margin-left:auto}.nhl-source-toggle,.nhl-source-add{display:inline-flex;height:24px;align-items:center;gap:4px;border:1px solid var(--ui-stroke-secondary);border-radius:5px;padding:0 7px;color:var(--ui-text-quaternary);font-size:9px;transition:border-color .15s,background .15s,color .15s}.nhl-source-toggle:hover,.nhl-source-add:hover{border-color:var(--ui-accent);color:var(--ui-text-primary)}.nhl-source-toggle.is-active{border-color:color-mix(in srgb,var(--ui-accent) 55%,var(--ui-stroke-secondary));background:color-mix(in srgb,var(--ui-accent) 9%,transparent);color:var(--ui-text-secondary)}.nhl-source-toggle.is-failed{border-color:var(--ui-danger);color:var(--ui-danger)}.nhl-source-add{color:var(--ui-accent)}.nhl-source-form{display:flex;flex-direction:column;gap:12px}.nhl-source-form label{display:flex;flex-direction:column;gap:5px}.nhl-source-form label>span{font-size:10px;font-weight:650}.nhl-source-form>small{line-height:1.45}.nhl-source-feedback{margin:0;border:1px solid var(--ui-stroke-secondary);border-radius:6px;background:var(--ui-bg-secondary);padding:8px 9px;line-height:1.45}.nhl-source-feedback.is-error{border-color:color-mix(in srgb,var(--ui-danger) 55%,var(--ui-stroke-secondary));color:var(--ui-danger)}.nhl-source-feedback.is-success{border-color:color-mix(in srgb,var(--ui-accent) 55%,var(--ui-stroke-secondary));color:var(--ui-text-secondary)}.nhl-custom-source-list{display:flex;flex-direction:column;gap:5px;border-top:1px solid var(--ui-stroke-secondary);padding-top:12px}.nhl-custom-source-list>div{display:flex;align-items:center;gap:10px;border:1px solid var(--ui-stroke-secondary);border-radius:6px;padding:7px 8px}.nhl-custom-source-list>div>span{display:flex;min-width:0;flex:1;flex-direction:column}.nhl-custom-source-list small{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.nhl-story-placeholder.is-compact{height:42px;width:58px;min-width:58px;border-bottom:0;border-radius:4px}.nhl-compact-story-image{height:42px!important;width:58px!important;min-width:58px;object-fit:cover;border-radius:4px}.nhl-affiliate-toggle{display:flex;align-items:center;justify-content:space-between;gap:12px;border:1px solid var(--ui-stroke-secondary);border-radius:8px;background:color-mix(in srgb,var(--ui-accent) 5%,var(--ui-bg-primary));padding:8px 11px}.nhl-affiliate-toggle>span{display:flex;align-items:center;gap:9px}.nhl-affiliate-toggle>span>span{display:flex;flex-direction:column;gap:1px}.nhl-affiliate-toggle small{display:block}.nhl-ahl-ledger{display:flex;flex-direction:column;gap:9px;border-top:1px solid var(--ui-stroke-secondary);padding-top:14px}.nhl-ahl-ledger>header{display:flex;align-items:center;justify-content:space-between;gap:12px}.nhl-ahl-ledger>header>span{display:flex;align-items:center;gap:9px}.nhl-ahl-ledger>header>span>span{display:flex;flex-direction:column}.nhl-ahl-rows{display:flex;flex-direction:column;overflow:hidden;border:1px solid var(--ui-stroke-secondary);border-radius:8px}.nhl-ahl-rows article{display:grid;grid-template-columns:150px minmax(0,1fr);gap:12px;border-top:1px solid var(--ui-stroke-secondary);padding:8px 10px}.nhl-ahl-rows article:first-child{border-top:0}.nhl-ahl-rows article>span{display:flex;align-items:center;gap:7px}.nhl-ahl-rows article>span:last-child{min-width:0;flex-direction:column;align-items:flex-start;gap:2px}.nhl-ahl-rows article small{line-height:1.35}.nhl-trade-toolbar{display:flex;align-items:center;justify-content:space-between;gap:14px;border:1px solid var(--ui-stroke-secondary);border-radius:8px;background:var(--ui-bg-secondary);padding:10px 12px}.nhl-trade-toolbar>span{display:flex;min-width:250px;align-items:center;gap:9px}.nhl-trade-toolbar>span>span{display:flex;flex-direction:column;gap:1px}.nhl-trade-toolbar>span>svg{color:var(--ui-accent)}.nhl-trade-toolbar small{line-height:1.35}.trade-range-picker{display:flex;min-width:0;flex-direction:column;gap:5px}.trade-range-picker>strong{color:var(--ui-text-tertiary);font-size:9px;text-transform:uppercase;letter-spacing:.08em}.nhl-trade-disclosure{margin:-6px 2px 0;color:var(--ui-text-quaternary);font-size:10px}.nhl-trade-list{display:flex;flex-direction:column;gap:12px}.nhl-trade-card{overflow:hidden;border:1px solid var(--ui-stroke-secondary);border-radius:9px;background:var(--ui-bg-secondary)}.nhl-trade-card>header{display:flex;flex-direction:column;gap:5px;border-bottom:1px solid var(--ui-stroke-secondary);padding:11px 13px}.nhl-trade-card>header>span{display:flex;align-items:center;gap:7px}.nhl-trade-card h3{font-size:14px;line-height:1.35}.nhl-trade-tree{display:flex;flex-direction:column;gap:10px;padding:12px 13px}.nhl-trade-route{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:12px}.nhl-trade-team{display:flex;align-items:center;gap:8px}.nhl-trade-team:last-child{justify-content:flex-end;text-align:right}.nhl-trade-packages{display:grid;grid-template-columns:1fr auto 1fr;align-items:stretch;gap:9px}.nhl-trade-packages>div{display:flex;min-width:0;flex-direction:column;gap:3px;border:1px solid var(--ui-stroke-secondary);border-radius:7px;background:var(--ui-bg-primary);padding:9px 10px}.nhl-trade-packages>div:last-child{text-align:right}.nhl-trade-packages>span{align-self:center;color:var(--ui-accent);font-size:16px}.nhl-trade-packages strong{font-size:11px;line-height:1.4}.nhl-pick-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:7px;border-top:1px solid var(--ui-stroke-secondary);padding-top:10px}.nhl-pick-grid h4,.nhl-lineage h4{grid-column:1/-1;color:var(--ui-text-secondary);font-size:10px;letter-spacing:.055em;text-transform:uppercase}.nhl-pick-node{display:flex;flex-direction:column;gap:5px;border-left:2px solid var(--ui-accent);border-radius:0 6px 6px 0;background:var(--ui-bg-primary);padding:8px 9px}.nhl-pick-node>span{display:flex;align-items:center;justify-content:space-between;gap:6px}.nhl-pick-node strong{font-size:11px}.nhl-pick-node small{line-height:1.35}.nhl-lineage{display:flex;flex-direction:column;gap:6px;border-top:1px solid var(--ui-stroke-secondary);padding-top:10px}.nhl-lineage>div{display:grid;grid-template-columns:22px 1fr;align-items:start;gap:7px}.nhl-lineage>div>span{display:flex;height:18px;width:18px;align-items:center;justify-content:center;border:1px solid var(--ui-stroke-secondary);border-radius:50%;color:var(--ui-accent);font-size:9px}.nhl-lineage p{margin:0;color:var(--ui-text-secondary);font-size:10px;line-height:1.5}.nhl-trade-card>footer{display:flex;align-items:center;gap:7px;border-top:1px solid var(--ui-stroke-secondary);padding:8px 12px}.nhl-trade-card>footer>small{margin-left:auto}.player-roster-hint{margin:0;border-left:2px solid var(--ui-accent);background:color-mix(in srgb,var(--ui-accent) 7%,transparent);padding:9px 11px;color:var(--ui-text-secondary);font-size:10px;line-height:1.45}
.sport-player-button{width:100%;color:inherit;font:inherit;text-align:left;cursor:pointer;transition:border-color .15s ease,background .15s ease,transform .15s ease}
.sport-player-button:hover{border-color:color-mix(in srgb,var(--ui-accent) 55%,var(--ui-stroke-secondary));background:color-mix(in srgb,var(--ui-accent) 10%,var(--ui-bg-secondary));transform:translateY(-1px)}
.sport-player-button:focus-visible{outline:2px solid var(--ui-accent);outline-offset:2px}
.sport-player-button:disabled{cursor:not-allowed;opacity:.55;transform:none}
.player-card-action{display:flex;margin-left:auto;align-items:center;gap:6px}
.player-card-chevron{margin-left:auto;color:var(--ui-text-tertiary);flex:0 0 auto}
.player-profile-dialog{width:min(1120px,calc(100vw - 32px));max-width:1120px!important;overflow:hidden}
.player-profile-shell{display:flex;width:100%;max-width:100%;max-height:min(84vh,920px);min-width:0;min-height:min(520px,calc(100vh - 80px));flex-direction:column}
.player-profile-dialog-header{min-width:0;flex:none;border-bottom:1px solid var(--ui-stroke-secondary);padding:17px 20px 13px}.player-profile-dialog-header p{overflow-wrap:anywhere;white-space:normal}
.player-profile-scroll{height:min(72vh,750px);min-width:0;min-height:0;flex:1}
.player-profile-loading,.player-profile-error{display:flex;flex-direction:column;gap:12px;padding:20px}
.player-profile-body{display:flex;flex-direction:column;gap:16px;padding:18px 20px 24px}
.player-profile-hero{position:relative;display:flex;min-height:150px;align-items:center;gap:18px;overflow:hidden;border:1px solid var(--ui-stroke-secondary);border-radius:9px;background:linear-gradient(120deg,color-mix(in srgb,var(--ui-accent) 18%,var(--ui-bg-secondary)),var(--ui-bg-secondary));padding:16px}
.player-profile-hero>img,.player-profile-placeholder{height:124px;width:124px;flex:0 0 124px;border:1px solid color-mix(in srgb,var(--ui-accent) 45%,var(--ui-stroke-secondary));border-radius:9px;background:var(--ui-bg-primary);object-fit:contain}
.player-profile-placeholder{display:flex;align-items:center;justify-content:center;color:var(--ui-text-tertiary)}
.player-profile-identity{display:flex;min-width:0;flex:1;flex-direction:column;gap:3px}
.player-profile-identity>span{color:var(--ui-accent);font-size:10px;font-weight:700;letter-spacing:.1em;text-transform:uppercase}
.player-profile-identity h2{margin:0;color:var(--ui-text-primary);font-size:24px;line-height:1.12}
.player-profile-identity p{margin:2px 0 0;color:var(--ui-text-secondary);font-size:12px}
.player-profile-team-logo{position:absolute;right:18px;bottom:14px;height:58px!important;width:58px!important;border:0!important;border-radius:0!important;background:transparent!important;opacity:.8;object-fit:contain!important}
.player-facts{display:grid;margin:0;grid-template-columns:repeat(4,minmax(0,1fr));gap:7px}
.player-facts>div{min-width:0;border:1px solid var(--ui-stroke-secondary);border-radius:7px;background:var(--ui-bg-secondary);padding:9px 10px}
.player-facts dt{color:var(--ui-text-tertiary);font-size:10px;font-weight:700;letter-spacing:.07em;text-transform:uppercase}
.player-facts dd{margin:3px 0 0;overflow-wrap:anywhere;color:var(--ui-text-primary);font-size:10px;font-weight:600;line-height:1.35}
.player-profile-section{display:flex;flex-direction:column;gap:9px;border:1px solid var(--ui-stroke-secondary);border-radius:8px;background:var(--ui-bg-secondary);padding:12px}
.player-profile-section>h3,.player-section-title h3{margin:0;color:var(--ui-text-primary);font-size:12px}
.player-section-title{display:flex;align-items:baseline;justify-content:space-between;gap:12px}
.player-section-title>span{color:var(--ui-text-tertiary);font-size:10px}
.player-stat-strip{display:grid;grid-template-columns:repeat(auto-fit,minmax(105px,1fr));gap:6px}
.player-stat-strip>div{display:flex;min-width:0;flex-direction:column;border:1px solid var(--ui-stroke-secondary);border-radius:6px;background:var(--ui-bg-primary);padding:9px}
.player-stat-strip small,.player-core-grid small{overflow:hidden;color:var(--ui-text-tertiary);font-size:10px;font-weight:700;letter-spacing:.05em;text-overflow:ellipsis;text-transform:uppercase;white-space:nowrap}
.player-stat-strip strong{margin-top:3px;color:var(--ui-text-primary);font-size:17px}
.player-stat-strip span{color:var(--ui-accent);font-size:10px}
.player-profile-tables{display:flex;flex-direction:column;gap:12px}
.player-career-table{overflow:hidden;padding:0}
.player-career-table>.player-section-title{padding:12px 12px 0}
.player-table-scroll{max-width:100%;overflow-x:auto}
.player-table-scroll table{width:max-content;min-width:100%;border-collapse:collapse;font-size:10px}
.player-table-scroll th,.player-table-scroll td{border-right:1px solid var(--ui-stroke-secondary);border-top:1px solid var(--ui-stroke-secondary);padding:7px 8px;text-align:right;white-space:nowrap}
.player-table-scroll th:first-child,.player-table-scroll td:first-child,.player-table-scroll th:nth-child(2),.player-table-scroll td:nth-child(2),.player-table-scroll th:nth-child(3),.player-table-scroll td:nth-child(3),.player-table-scroll th:nth-child(4),.player-table-scroll td:nth-child(4){text-align:left}
.player-table-scroll th{position:sticky;top:0;background:var(--ui-bg-tertiary);color:var(--ui-text-tertiary);font-size:10px;letter-spacing:.04em;text-transform:uppercase}
.player-table-scroll td{color:var(--ui-text-secondary)}
.player-table-scroll tr:hover td{background:color-mix(in srgb,var(--ui-accent) 5%,transparent)}
.player-table-scroll tr.is-total td{border-top:1px solid color-mix(in srgb,var(--ui-accent) 55%,var(--ui-stroke-secondary));background:color-mix(in srgb,var(--ui-accent) 7%,transparent);color:var(--ui-text-primary);font-weight:700}
.player-table-note{margin:0;padding:0 12px 10px;color:var(--ui-text-tertiary);font-size:10px}
.player-data-note{color:var(--ui-text-tertiary);font-size:10px}
.player-core-ledger{display:flex;flex-direction:column;gap:6px}
.player-core-ledger details{overflow:hidden;border:1px solid var(--ui-stroke-secondary);border-radius:7px;background:var(--ui-bg-primary)}
.player-core-ledger summary{display:flex;cursor:pointer;list-style:none;align-items:center;justify-content:space-between;gap:12px;padding:10px 11px;color:var(--ui-text-primary);font-size:10px}
.player-core-ledger summary::-webkit-details-marker{display:none}
.player-core-ledger summary>span{color:var(--ui-text-tertiary);font-size:10px;font-weight:500}
.player-core-ledger details>p{margin:0;border-top:1px solid var(--ui-stroke-secondary);padding:8px 10px;color:var(--ui-text-tertiary);font-size:10px}
.player-core-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px;border-top:1px solid var(--ui-stroke-secondary);padding:9px}
.player-core-grid>div{display:flex;min-width:0;flex-direction:column;border:1px solid var(--ui-stroke-secondary);border-radius:6px;background:var(--ui-bg-secondary);padding:8px}
.player-core-grid strong{margin-top:2px;color:var(--ui-text-primary);font-size:14px}
.player-core-grid span{overflow:hidden;color:var(--ui-text-tertiary);font-size:10px;text-overflow:ellipsis;white-space:nowrap}
.player-career-total-groups{display:flex;flex-direction:column;gap:8px}
.player-career-total-groups>div>strong{display:block;margin-bottom:5px;color:var(--ui-accent);font-size:10px;text-transform:uppercase}
.player-awards{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px}
.player-awards>div{display:flex;align-items:flex-start;gap:8px;border:1px solid var(--ui-stroke-secondary);border-radius:6px;background:var(--ui-bg-primary);padding:9px;color:var(--ui-accent)}
.player-awards span{display:flex;min-width:0;flex-direction:column;color:var(--ui-text-primary);font-size:10px}
.player-awards small{color:var(--ui-text-tertiary);font-size:10px}
.player-profile-source{border-color:color-mix(in srgb,var(--ui-accent) 35%,var(--ui-stroke-secondary));background:color-mix(in srgb,var(--ui-accent) 7%,var(--ui-bg-secondary));color:var(--ui-text-secondary);font-size:10px}
.player-profile-source>span{display:flex;align-items:flex-start;gap:7px;line-height:1.45}
.player-profile-source svg{flex:0 0 auto;color:var(--ui-accent)}
.player-profile-dialog-footer{min-width:0;flex:none;border-top:1px solid var(--ui-stroke-secondary);padding:11px 16px}
.player-profile-dialog-footer>div{display:flex;width:100%;min-width:0;align-items:center;justify-content:space-between;gap:14px}
.player-profile-dialog-footer small{min-width:0;max-width:660px;overflow-wrap:anywhere;color:var(--ui-text-tertiary);font-size:10px;line-height:1.4}
@media(max-width:760px){.player-profile-dialog{width:calc(100vw - 16px)}.player-profile-shell{min-height:0}.player-profile-body{padding:12px}.player-profile-hero{align-items:flex-start}.player-profile-hero>img,.player-profile-placeholder{height:84px;width:84px;flex-basis:84px}.player-profile-identity h2{font-size:18px}.player-profile-team-logo{display:none}.player-facts{grid-template-columns:repeat(2,minmax(0,1fr))}.player-core-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.player-awards{grid-template-columns:1fr}.player-profile-dialog-footer>div{align-items:stretch;flex-direction:column}.player-profile-dialog-footer button{width:100%}}@media(max-width:900px){.nhl-hero{align-items:flex-start}.nhl-dashboard-grid{grid-template-columns:1fr}.nhl-card-span-2{grid-column:auto}.nhl-choice-grid{grid-template-columns:repeat(6,minmax(0,1fr))}.nhl-secondary-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.nhl-updated,.nhl-compare-toggle>span{display:none}.nhl-trade-toolbar{align-items:stretch;flex-direction:column}.nhl-trade-toolbar>span{min-width:0}.nhl-trade-route,.nhl-trade-packages{grid-template-columns:1fr}.nhl-trade-route>svg,.nhl-trade-packages>span{justify-self:center;transform:rotate(90deg)}.nhl-trade-team:last-child,.nhl-trade-packages>div:last-child{justify-content:flex-start;text-align:left}}
.sport-switcher{display:flex;flex:none;align-items:center;gap:4px;border-block:1px solid var(--ui-stroke-secondary);background:var(--ui-bg-secondary);padding:5px 18px;overflow-x:auto}.sport-switcher.is-compact{padding:4px 8px}.sport-switch{display:flex;height:28px;flex:none;align-items:center;gap:5px;border:1px solid transparent;border-radius:6px;padding:0 10px;color:var(--ui-text-tertiary);transition:background .15s,border-color .15s,color .15s}.sport-switch:hover{background:var(--chrome-action-hover);color:var(--ui-text-primary)}.sport-switch.is-active{border-color:color-mix(in srgb,var(--ui-accent) 55%,var(--ui-stroke-secondary));background:color-mix(in srgb,var(--ui-accent) 10%,transparent);color:var(--ui-text-primary)}.sport-switch span{font-size:14px}.sport-switch strong{font-size:10px}.sport-team-logo{display:block;flex:none;height:34px;width:34px;object-fit:contain}.sport-team-logo.is-sm{height:22px;width:22px}.sport-team-logo.is-lg{height:64px;width:64px}.sport-team-fallback{display:flex;align-items:center;justify-content:center;border:1px solid var(--ui-stroke-secondary);border-radius:50%;background:var(--ui-bg-tertiary);font-size:9px}.sport-team-tabs{display:flex;min-height:38px;flex:none;align-items:center;border-bottom:1px solid var(--ui-stroke-secondary);padding:0 14px}.sport-team-tabs-track{display:flex;min-width:0;flex:1;gap:3px;overflow-x:auto}.sport-team-tab{display:flex;height:36px;flex:none;align-items:center;gap:6px;border-bottom:2px solid transparent;padding:0 9px;color:var(--ui-text-tertiary)}.sport-team-tab:hover{background:var(--chrome-action-hover);color:var(--ui-text-primary)}.sport-team-tab.is-active{border-bottom-color:var(--ui-accent);color:var(--ui-text-primary)}.sport-settings{display:flex;max-height:min(800px,90vh);flex-direction:column}.sport-settings-leagues{display:flex;gap:5px;border-bottom:1px solid var(--ui-stroke-secondary);padding:8px 20px}.sport-settings-body{display:flex;flex-direction:column;gap:22px;padding:18px 20px 24px}.sport-settings-body>section{display:flex;flex-direction:column;gap:4px}.sport-settings-team-grid{display:grid;grid-template-columns:repeat(8,minmax(0,1fr));gap:5px;margin-top:10px}.sport-settings-team{display:flex;min-width:0;flex-direction:column;align-items:center;gap:3px;border:1px solid var(--ui-stroke-secondary);border-radius:6px;padding:6px 3px;color:var(--ui-text-tertiary)}.sport-settings-team:hover,.sport-settings-team.is-selected{border-color:var(--ui-accent);color:var(--ui-text-primary)}.sport-settings-team.is-default{opacity:.75}.sport-settings-team:disabled{cursor:default}.sport-settings-team span{font-size:9px;font-weight:700}.sport-provider-note{border:1px solid var(--ui-stroke-secondary);border-radius:7px;background:var(--ui-bg-secondary);padding:11px 12px}.sport-provider-note p{color:var(--ui-text-tertiary);font-size:10px;line-height:1.45}.sport-settings-footer{display:flex;align-items:center;justify-content:space-between;border-top:1px solid var(--ui-stroke-secondary);padding:12px 20px}.sport-trade-toolbar{display:flex;align-items:center;justify-content:space-between;gap:12px;border:1px solid var(--ui-stroke-secondary);border-radius:8px;background:var(--ui-bg-secondary);padding:10px 12px}.sport-trade-toolbar>span{display:flex;align-items:center;gap:8px}.sport-trade-toolbar>span>span{display:flex;flex-direction:column}.sport-trade-toolbar strong{font-size:11px}.sport-trade-toolbar small{color:var(--ui-text-tertiary);font-size:10px}.sport-trade-disclosure,.sport-trade-warning{border-left:2px solid var(--ui-accent);background:color-mix(in srgb,var(--ui-accent) 5%,transparent);padding:8px 10px;color:var(--ui-text-tertiary);font-size:10px;line-height:1.5}.sport-trade-warning{border-color:var(--ui-warning);color:var(--ui-text-secondary)}.sport-trade-list{display:grid;gap:10px}.sport-trade-card{overflow:hidden;border:1px solid var(--ui-stroke-secondary);border-radius:9px;background:var(--ui-bg-secondary)}.sport-trade-card>header{display:flex;flex-direction:column;gap:7px;padding:13px 14px}.sport-trade-card>header>span{display:flex;align-items:center;gap:7px}.sport-trade-card>header small{color:var(--ui-text-tertiary);font-size:10px}.sport-trade-card h3{font-size:12px;line-height:1.5}.sport-trade-card details{border-top:1px solid var(--ui-stroke-secondary)}.sport-trade-card summary{display:flex;cursor:pointer;list-style:none;align-items:center;padding:8px 14px;color:var(--ui-text-tertiary);font-size:10px}.sport-trade-card summary::-webkit-details-marker{display:none}.sport-trade-card summary>span{display:flex;align-items:center;gap:6px}.sport-trade-details{display:grid;gap:10px;border-top:1px solid var(--ui-stroke-secondary);padding:12px 14px}.sport-trade-route{display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);align-items:center;gap:10px}.sport-trade-route>span{display:flex;align-items:center;gap:7px;border:1px solid var(--ui-stroke-secondary);border-radius:7px;background:var(--ui-bg-primary);padding:8px}.sport-trade-route>span:last-child{justify-content:flex-end;text-align:right}.sport-trade-assets{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}.sport-trade-assets>span{display:flex;min-width:0;flex-direction:column;gap:3px;border:1px solid var(--ui-stroke-secondary);border-radius:7px;padding:9px 10px}.sport-trade-assets small{color:var(--ui-accent);font-size:10px;font-weight:700;letter-spacing:.08em}.sport-trade-assets strong{font-size:10px;line-height:1.45}.sport-trade-evidence{border-left:2px solid var(--ui-accent);padding-left:10px;color:var(--ui-text-secondary);font-size:10px;line-height:1.5}.sport-trade-details footer{display:flex;align-items:center;gap:6px;color:var(--ui-text-tertiary);font-size:9px}.sport-trade-details footer button{margin-left:auto}.sport-ticker{flex:none;padding:9px 18px 4px}.sport-kicker{display:block;margin-bottom:6px;font-size:9px;font-weight:700;letter-spacing:.08em;text-transform:uppercase}.sport-ticker-track{display:flex;gap:7px;overflow-x:auto;padding-bottom:4px}.sport-score-tile{display:flex;width:150px;flex:none;flex-direction:column;gap:4px;border:1px solid var(--ui-stroke-secondary);border-radius:7px;background:var(--ui-bg-secondary);padding:7px 8px;text-align:left}.sport-score-tile.is-active{border-color:color-mix(in srgb,var(--ui-accent) 60%,var(--ui-stroke-secondary));background:color-mix(in srgb,var(--ui-accent) 8%,var(--ui-bg-secondary))}.sport-score-tile>span{display:flex;align-items:center;gap:5px}.sport-score-tile img{height:16px;width:16px;object-fit:contain}.sport-score-tile b{margin-left:auto}.sport-hero{display:flex;flex:none;align-items:center;gap:14px;margin:11px 18px;border:1px solid var(--ui-stroke-secondary);border-radius:10px;background:color-mix(in srgb,var(--ui-accent) 7%,var(--ui-bg-secondary));padding:14px 18px}.sport-hero-copy{display:flex;min-width:0;flex:1;flex-direction:column}.sport-hero-copy small{font-size:9px;font-weight:700;letter-spacing:.1em}.sport-hero-copy h2{font-size:20px;line-height:1.2}.sport-next{display:flex;min-width:170px;flex-direction:column;align-items:flex-end;border:1px solid color-mix(in srgb,var(--ui-accent) 35%,var(--ui-stroke-secondary));border-radius:7px;background:color-mix(in srgb,var(--ui-accent) 9%,transparent);padding:8px 10px}.sport-game-list{display:flex;flex-direction:column;gap:6px}.sport-game-card{display:flex;align-items:center;gap:11px;border:1px solid var(--ui-stroke-secondary);border-radius:7px;background:var(--ui-bg-secondary);padding:9px 10px;text-align:left;transition:border-color .15s,background .15s}.sport-game-card:hover{border-color:var(--ui-accent);background:var(--chrome-action-hover)}.sport-game-date{display:flex;width:78px;flex:none;flex-direction:column;gap:4px}.sport-game-copy{display:flex;min-width:0;flex:1;flex-direction:column}.sport-game-copy strong,.sport-game-copy small{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.sport-game-score{font-size:14px}.sport-news-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.sport-story{display:grid;grid-template-columns:120px minmax(0,1fr);min-height:130px;overflow:hidden;border:1px solid var(--ui-stroke-secondary);border-radius:8px;background:var(--ui-bg-secondary)}.sport-story>img,.sport-story-placeholder{height:100%;min-height:130px;width:120px;object-fit:cover}.sport-story-placeholder{display:flex;align-items:center;justify-content:center;background:var(--ui-bg-tertiary);color:var(--ui-text-quaternary)}.sport-story>div{display:flex;min-width:0;flex-direction:column;gap:6px;padding:10px}.sport-story h3{font-size:12px;line-height:1.3}.sport-story p{display:-webkit-box;overflow:hidden;color:var(--ui-text-tertiary);font-size:10px;line-height:1.4;-webkit-box-orient:vertical;-webkit-line-clamp:3}.sport-story-meta{display:flex;align-items:center;gap:6px}.sport-story button{align-self:flex-start;margin-top:auto}.sport-standings-wrap{overflow:auto}.sport-standings{width:100%;border-collapse:collapse}.sport-standings th,.sport-standings td{border-bottom:1px solid var(--ui-stroke-secondary);padding:8px 10px;text-align:right}.sport-standings th:first-child,.sport-standings td:first-child{text-align:left}.sport-standings td>span{display:flex;align-items:center;gap:7px}.sport-standings tbody tr{cursor:pointer}.sport-standings tbody tr:hover,.sport-standings tbody tr.is-active{background:color-mix(in srgb,var(--ui-accent) 7%,transparent)}.sport-roster-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}.sport-player{display:flex;min-width:0;align-items:center;gap:9px;border:1px solid var(--ui-stroke-secondary);border-radius:7px;background:var(--ui-bg-secondary);padding:8px}.sport-player>img,.sport-player-placeholder{height:44px;width:44px;flex:none;border-radius:50%;object-fit:cover}.sport-player-placeholder{display:flex;align-items:center;justify-content:center;background:var(--ui-bg-tertiary)}.sport-player>span{display:flex;min-width:0;flex-direction:column}.sport-player strong,.sport-player small{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.sport-picker-list{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:5px}.sport-picker-row{display:flex;align-items:center;gap:9px;border:1px solid var(--ui-stroke-secondary);border-radius:7px;padding:8px;text-align:left}.sport-picker-row:hover{border-color:var(--ui-accent);background:var(--chrome-action-hover)}.sport-picker-row>span{display:flex;min-width:0;flex:1;flex-direction:column}.sport-picker-row>svg{margin-left:auto}.sport-compact-team{display:flex;align-items:center;gap:10px;margin:8px;border:1px solid var(--ui-stroke-secondary);border-radius:8px;background:var(--ui-bg-secondary);padding:10px;text-align:left}.sport-compact-team>span{display:flex;min-width:0;flex-direction:column}.sport-compact-team em{color:var(--ui-accent);font-size:9px;font-style:normal}.sport-compact .sport-news-grid{grid-template-columns:1fr}.sport-compact .sport-story{grid-template-columns:58px minmax(0,1fr);min-height:62px}.sport-compact .sport-story>img,.sport-compact .sport-story-placeholder{height:62px;min-height:62px;width:58px}.sport-compact .sport-story p{display:none}.sport-record-strip{display:flex;align-items:center;gap:20px}.sport-record-strip span{color:var(--ui-text-secondary)}
.sport-trade-player-action{display:flex;align-items:center;justify-content:space-between;gap:12px;border-top:1px solid var(--ui-stroke-secondary);background:color-mix(in srgb,var(--ui-accent) 7%,var(--ui-bg-secondary));padding:9px 13px}
.sport-trade-player-action>span{display:flex;min-width:0;align-items:center;gap:8px;color:var(--ui-accent)}
.sport-trade-player-action>span>span{display:flex;min-width:0;flex-direction:column;color:var(--ui-text-primary)}
.sport-trade-player-action strong{font-size:10px}
.sport-trade-player-action small{overflow:hidden;color:var(--ui-text-tertiary);font-size:10px;text-overflow:ellipsis;white-space:nowrap}
.trade-intelligence-dialog{width:min(1160px,calc(100vw - 32px));max-width:1160px!important;overflow:hidden}
.trade-intelligence-shell{display:flex;max-height:min(84vh,900px);flex-direction:column}
.trade-intelligence-header{border-bottom:1px solid var(--ui-stroke-secondary);padding:17px 20px 13px}
.trade-intelligence-scroll{min-height:0;max-height:min(74vh,770px);flex:1;overflow-y:auto}
.trade-intelligence-body{display:flex;flex-direction:column;gap:14px;padding:16px 18px 22px}
.trade-intelligence-deal{display:flex;align-items:center;gap:11px;border:1px solid color-mix(in srgb,var(--ui-accent) 45%,var(--ui-stroke-secondary));border-radius:8px;background:color-mix(in srgb,var(--ui-accent) 8%,var(--ui-bg-secondary));padding:11px 12px;color:var(--ui-accent)}
.trade-intelligence-deal-copy{display:flex;min-width:0;flex:1;flex-direction:column}
.trade-intelligence-deal small{font-size:10px;font-weight:700;letter-spacing:.08em}
.trade-intelligence-deal strong{overflow:hidden;color:var(--ui-text-primary);font-size:11px;line-height:1.4;text-overflow:ellipsis;white-space:nowrap}
.trade-player-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(255px,1fr));gap:9px}
.trade-player-card{display:grid;grid-template-columns:70px minmax(0,1fr);align-items:start;gap:11px;border:1px solid var(--ui-stroke-secondary);border-radius:9px;background:var(--ui-bg-secondary);padding:11px}
.trade-player-card.is-unresolved{border-style:dashed;background:color-mix(in srgb,var(--ui-warning) 4%,var(--ui-bg-secondary))}
.trade-player-card>img,.trade-player-placeholder{height:70px;width:70px;border:1px solid var(--ui-stroke-secondary);border-radius:7px;background:var(--ui-bg-primary);object-fit:contain}
.trade-player-placeholder{display:flex;align-items:center;justify-content:center;color:var(--ui-text-tertiary)}
.trade-player-card-copy{display:flex;min-width:0;flex-direction:column;gap:3px}
.trade-player-card-copy>small{overflow:hidden;color:var(--ui-accent);font-size:10px;font-weight:700;letter-spacing:.04em;text-overflow:ellipsis;text-transform:uppercase;white-space:nowrap}
.trade-player-card-copy h3{margin:0;overflow:hidden;color:var(--ui-text-primary);font-size:14px;text-overflow:ellipsis;white-space:nowrap}
.trade-player-name-button{max-width:100%;border-radius:4px;text-align:left}.trade-player-name-button:hover h3{color:var(--ui-accent);text-decoration:underline;text-underline-offset:3px}
.trade-player-card-copy>p{margin:0;color:var(--ui-text-tertiary);font-size:10px;line-height:1.4}
.trade-player-status{display:flex;min-height:28px;align-items:center;gap:6px;border:1px solid transparent;border-radius:5px;padding:2px;text-align:left}.trade-player-status:hover{border-color:var(--ui-stroke-secondary);background:var(--chrome-action-hover)}
.trade-player-status img{margin-left:auto;height:22px;width:22px;object-fit:contain}
.trade-player-stat-strip{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:4px;margin:5px 0 6px}
.trade-player-stat-strip>span,.trade-player-stat-strip>button{display:flex;min-width:0;flex-direction:column;border:1px solid var(--ui-stroke-secondary);border-radius:5px;background:var(--ui-bg-primary);padding:5px 6px;text-align:left}.trade-player-stat-strip>button:hover{border-color:var(--ui-accent);background:color-mix(in srgb,var(--ui-accent) 6%,var(--ui-bg-primary))}
.trade-player-stat-strip small{overflow:hidden;color:var(--ui-text-tertiary);font-size:10px;font-weight:700;text-overflow:ellipsis;white-space:nowrap}
.trade-player-stat-strip strong{color:var(--ui-text-primary);font-size:12px}
.trade-player-stat-strip em{overflow:hidden;color:var(--ui-accent);font-size:10px;font-style:normal;text-overflow:ellipsis;white-space:nowrap}
.trade-player-no-stats{margin:6px 0!important;border-left:2px solid var(--ui-stroke-secondary);padding:5px 7px!important;color:var(--ui-text-tertiary);font-size:10px;text-align:left}.trade-player-no-stats:hover{background:var(--chrome-action-hover)}
.trade-player-profile-button{align-self:flex-start;margin-top:auto}
.trade-comparison-table{overflow:hidden;border:1px solid var(--ui-stroke-secondary);border-radius:8px;background:var(--ui-bg-secondary)}
.trade-comparison-table>header{display:flex;align-items:baseline;justify-content:space-between;gap:12px;padding:11px 12px}
.trade-comparison-table h3{margin:0;color:var(--ui-text-primary);font-size:11px}
.trade-comparison-table header small{color:var(--ui-text-tertiary);font-size:10px;text-align:right}
.trade-comparison-scroll{overflow-x:auto}
.trade-comparison-scroll table{width:100%;min-width:600px;border-collapse:collapse;font-size:10px}
.trade-comparison-scroll th,.trade-comparison-scroll td{border-right:1px solid var(--ui-stroke-secondary);border-top:1px solid var(--ui-stroke-secondary);padding:8px 10px;text-align:center;white-space:nowrap}
.trade-comparison-scroll th:first-child,.trade-comparison-scroll td:first-child{position:sticky;left:0;z-index:1;background:var(--ui-bg-tertiary);text-align:left}
.trade-comparison-scroll th{background:var(--ui-bg-tertiary);color:var(--ui-text-secondary);font-size:10px;font-weight:700}
.trade-comparison-player-head{display:flex;width:100%;flex-direction:column;align-items:center;gap:1px;border-radius:4px;padding:2px;color:inherit}.trade-comparison-player-head:hover{background:var(--chrome-action-hover);color:var(--ui-accent)}.trade-comparison-player-head small{font-size:10px;font-weight:500}
.trade-comparison-scroll td{color:var(--ui-text-primary);font-weight:600}
.trade-comparison-note{margin:0;border-left:2px solid var(--ui-warning);background:color-mix(in srgb,var(--ui-warning) 6%,transparent);padding:8px 10px;color:var(--ui-text-secondary);font-size:10px;line-height:1.45}
.trade-intelligence-disclosure{margin:0;border-left:2px solid var(--ui-accent);background:color-mix(in srgb,var(--ui-accent) 6%,transparent);padding:9px 10px;color:var(--ui-text-tertiary);font-size:10px;line-height:1.5}
.trade-intelligence-footer{border-top:1px solid var(--ui-stroke-secondary);padding:11px 16px}
.trade-date-button{display:inline-flex;min-height:28px;align-items:center;border:1px solid transparent;border-radius:5px;padding:2px 6px;color:var(--ui-text-tertiary);font-size:10px;text-decoration:underline;text-decoration-color:color-mix(in srgb,var(--ui-accent) 55%,transparent);text-underline-offset:3px}.trade-date-button:hover{border-color:var(--ui-stroke-secondary);background:var(--chrome-action-hover);color:var(--ui-text-primary)}
.trade-team-button,.sport-trade-team-button{cursor:pointer}.trade-team-button{border:1px solid transparent;border-radius:8px;padding:5px}.trade-team-button:hover,.sport-trade-team-button:hover{border-color:color-mix(in srgb,var(--ui-accent) 50%,var(--ui-stroke-secondary));background:color-mix(in srgb,var(--ui-accent) 7%,transparent)}.sport-trade-team-button{display:flex;min-width:0;min-height:44px;align-items:center;gap:8px;border:1px solid transparent;border-radius:8px;padding:5px 7px;color:var(--ui-text-primary)}
.trade-asset-buttons{display:flex;min-width:0;flex-wrap:wrap;gap:6px}.trade-entity-button{display:flex;min-width:0;min-height:38px;flex-direction:column;align-items:flex-start;justify-content:center;border:1px solid var(--ui-stroke-secondary);border-radius:7px;background:var(--ui-bg-primary);padding:5px 8px;text-align:left;transition:border-color .15s,background .15s}.trade-entity-button:hover{border-color:color-mix(in srgb,var(--ui-accent) 60%,var(--ui-stroke-secondary));background:color-mix(in srgb,var(--ui-accent) 7%,var(--ui-bg-primary))}.trade-entity-button small{color:var(--ui-accent)!important;font-size:10px!important;font-weight:700;letter-spacing:.04em;text-transform:uppercase}.trade-entity-button strong{max-width:100%;color:var(--ui-text-primary);font-size:11px;line-height:1.35;overflow-wrap:anywhere}.trade-entity-button.is-unresolved{border-style:dashed}.sport-trade-evidence.trade-entity-button{width:100%;font-size:11px;line-height:1.45}
.nhl-pick-node:is(button){width:100%;cursor:pointer;color:inherit;text-align:left}.nhl-pick-node:is(button):hover{border-color:color-mix(in srgb,var(--ui-accent) 60%,var(--ui-stroke-secondary));background:color-mix(in srgb,var(--ui-accent) 7%,var(--ui-bg-primary))}
.trade-context-dialog{width:min(700px,calc(100vw - 24px));max-width:700px!important;overflow:hidden}.trade-context-shell{display:flex;max-height:min(84vh,760px);flex-direction:column}.trade-context-header{border-bottom:1px solid var(--ui-stroke-secondary);padding:16px 18px 12px}.trade-context-body{display:flex;min-height:0;flex:1;flex-direction:column;gap:11px;overflow-y:auto;padding:16px 18px}.trade-context-highlight{display:flex;flex-direction:column;gap:3px;border:1px solid color-mix(in srgb,var(--ui-accent) 45%,var(--ui-stroke-secondary));border-radius:8px;background:color-mix(in srgb,var(--ui-accent) 7%,var(--ui-bg-secondary));padding:11px}.trade-context-highlight small,.trade-context-evidence small,.trade-team-quick-identity small{color:var(--ui-accent);font-size:10px;font-weight:700;letter-spacing:.06em}.trade-context-highlight strong{font-size:14px;overflow-wrap:anywhere}.trade-context-evidence{display:flex;flex-direction:column;gap:5px;border:1px solid var(--ui-stroke-secondary);border-radius:8px;background:var(--ui-bg-secondary);padding:11px}.trade-context-evidence p{margin:0;color:var(--ui-text-secondary);font-size:11px;line-height:1.55;white-space:pre-wrap;overflow-wrap:anywhere}.trade-context-provenance{display:flex;align-items:center;gap:8px;color:var(--ui-accent)}.trade-context-provenance span{display:flex;min-width:0;flex-direction:column}.trade-context-provenance strong{color:var(--ui-text-primary);font-size:11px}.trade-context-provenance small{color:var(--ui-text-tertiary);font-size:10px}.trade-context-footer{border-top:1px solid var(--ui-stroke-secondary);padding:11px 16px}.trade-context-footer>div{display:flex;width:100%;justify-content:flex-end;gap:8px}.trade-team-quick-identity{display:flex;align-items:center;gap:13px;border:1px solid var(--ui-stroke-secondary);border-radius:9px;background:var(--ui-bg-secondary);padding:13px}.trade-team-quick-identity>span:last-child{display:flex;min-width:0;flex-direction:column}.trade-team-quick-identity h3{margin:1px 0;color:var(--ui-text-primary);font-size:17px}.trade-team-quick-identity p{margin:0;color:var(--ui-text-tertiary);font-size:11px}
.nhl-lineage ol{display:flex;flex-direction:column;gap:8px;margin:0;padding-left:22px;list-style:decimal}.nhl-lineage li{padding-left:3px;color:var(--ui-text-secondary);font-size:11px;line-height:1.55;overflow-wrap:anywhere}.trade-history-error{display:flex;align-items:flex-start;justify-content:space-between;gap:12px;border:1px solid color-mix(in srgb,var(--ui-danger) 55%,var(--ui-stroke-secondary));border-radius:8px;padding:11px}.trade-history-error p{margin:0;color:var(--ui-danger)}
.transaction-graph-dialog{width:min(1280px,calc(100vw - 24px));max-width:min(1280px,calc(100vw - 24px))!important;overflow:hidden}.transaction-graph-shell{display:flex;max-height:min(90vh,860px);min-height:min(720px,calc(100vh - 48px));flex-direction:column}.transaction-graph-header{border-bottom:1px solid var(--ui-stroke-secondary);padding:16px 18px 12px}.transaction-graph-toolbar{display:flex;align-items:stretch;justify-content:space-between;gap:12px;border-bottom:1px solid var(--ui-stroke-secondary);background:var(--ui-bg-secondary);padding:10px 18px}.transaction-graph-scope{display:flex;align-items:center;gap:4px}.transaction-graph-scope button{min-height:32px;border:1px solid var(--ui-stroke-secondary);border-radius:6px;padding:0 10px;color:var(--ui-text-tertiary);font-size:9px;font-weight:700;letter-spacing:.08em}.transaction-graph-scope button.is-active{border-color:color-mix(in srgb,var(--ui-accent) 65%,var(--ui-stroke-secondary));background:color-mix(in srgb,var(--ui-accent) 12%,transparent);color:var(--ui-text-primary)}.transaction-graph-scope button:disabled{cursor:not-allowed;opacity:.45}.transaction-graph-metrics{display:grid;grid-template-columns:repeat(6,minmax(64px,1fr));gap:6px}.transaction-graph-metric{display:flex;min-width:64px;flex-direction:column;align-items:center;justify-content:center;border:1px solid var(--ui-stroke-secondary);border-radius:6px;background:var(--ui-bg-primary);padding:5px 8px}.transaction-graph-metric strong{font-size:14px}.transaction-graph-metric small{font-size:8px;text-transform:uppercase;letter-spacing:.07em}.transaction-graph-empty{display:flex;min-height:320px;align-items:center;justify-content:center;padding:24px}.transaction-graph-body{display:grid;min-height:0;flex:1;grid-template-columns:minmax(230px,30%) minmax(0,1fr);overflow:hidden}.transaction-graph-timeline{min-height:0;overflow-y:auto;border-right:1px solid var(--ui-stroke-secondary);padding:14px}.transaction-graph-timeline h3,.transaction-graph-detail h4{margin:0 0 9px;font-size:11px;text-transform:uppercase;letter-spacing:.07em}.transaction-graph-timeline ol{display:flex;flex-direction:column;gap:6px;margin:0;padding:0;list-style:none}.transaction-graph-timeline button{display:flex;width:100%;min-height:64px;flex-direction:column;align-items:flex-start;gap:3px;border:1px solid var(--ui-stroke-secondary);border-radius:7px;padding:8px;text-align:left}.transaction-graph-timeline button:hover,.transaction-graph-timeline button.is-active{border-color:color-mix(in srgb,var(--ui-accent) 60%,var(--ui-stroke-secondary));background:color-mix(in srgb,var(--ui-accent) 9%,transparent)}.transaction-graph-timeline button strong{display:-webkit-box;overflow:hidden;font-size:10px;line-height:1.35;-webkit-box-orient:vertical;-webkit-line-clamp:2}.transaction-graph-timeline button span{color:var(--ui-text-quaternary);font-size:8px;font-weight:700;letter-spacing:.08em}.transaction-graph-detail{display:flex;min-height:0;flex-direction:column;gap:16px;overflow-y:auto;padding:16px 18px}.transaction-graph-detail>section{border:1px solid var(--ui-stroke-secondary);border-radius:9px;background:var(--ui-bg-secondary);padding:12px}.transaction-graph-title{background:linear-gradient(135deg,color-mix(in srgb,var(--ui-accent) 10%,var(--ui-bg-secondary)),var(--ui-bg-secondary))!important}.transaction-graph-title h3{margin:3px 0 4px;font-size:15px;line-height:1.35}.transaction-graph-title>small{color:var(--ui-accent);font-size:9px;font-weight:700;text-transform:uppercase;letter-spacing:.08em}.transaction-graph-title p,.transaction-graph-evidence p{margin:0;color:var(--ui-text-tertiary)}.transaction-graph-routes{display:flex;flex-direction:column;gap:8px}.transaction-graph-route{display:grid;grid-template-columns:minmax(120px,1fr) 22px minmax(160px,1.25fr) 22px minmax(120px,1fr);align-items:stretch;gap:5px}.transaction-graph-team-node,.transaction-graph-asset{display:flex;min-width:0;min-height:60px;flex-direction:column;align-items:flex-start;justify-content:center;gap:3px;border:1px solid var(--ui-stroke-secondary);border-radius:7px;background:var(--ui-bg-primary);padding:8px}.transaction-graph-team-node small,.transaction-graph-asset small{font-size:8px;font-weight:700;letter-spacing:.07em}.transaction-graph-team-node strong,.transaction-graph-asset strong{max-width:100%;overflow-wrap:anywhere;font-size:10px}.transaction-graph-asset span{color:var(--ui-text-quaternary);font-size:8px}.transaction-graph-asset.is-player{color:inherit;text-align:left;cursor:pointer}.transaction-graph-asset.is-player:hover{border-color:var(--ui-accent);background:color-mix(in srgb,var(--ui-accent) 8%,var(--ui-bg-primary))}.transaction-graph-arrow{display:flex;align-items:center;justify-content:center;color:var(--ui-accent);font-size:16px}.transaction-graph-picks{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}.transaction-graph-pick{display:flex;min-width:0;flex-direction:column;gap:5px;border:1px solid var(--ui-stroke-secondary);border-radius:7px;background:var(--ui-bg-primary);padding:9px}.transaction-graph-pick>span{display:flex;align-items:center;flex-wrap:wrap;gap:7px}.transaction-graph-pick strong{min-width:0;overflow-wrap:anywhere;font-size:10px}.transaction-graph-pick p{margin:0;color:var(--ui-text-secondary);font-size:9px}.transaction-graph-pick>small{overflow-wrap:anywhere;font-size:8px}.transaction-graph-pick ol{display:flex;flex-direction:column;gap:3px;margin:2px 0 0;padding-left:18px}.transaction-graph-pick li{color:var(--ui-text-tertiary);font-size:8px;line-height:1.4;overflow-wrap:anywhere}.transaction-graph-evidence{display:flex;flex-direction:column;align-items:flex-start;gap:6px}.transaction-graph-footer{border-top:1px solid var(--ui-stroke-secondary);padding:10px 16px}.transaction-graph-footer>div{display:flex;width:100%;align-items:center;justify-content:space-between;gap:12px}.transaction-graph-scope button:focus-visible,.transaction-graph-timeline button:focus-visible,.transaction-graph-asset.is-player:focus-visible{outline:2px solid var(--ui-accent);outline-offset:2px}
.sport-trade-details>footer{font-size:10px!important}.sport-trade-details>footer button{min-height:32px;font-size:10px}
.trade-date-button:focus-visible,.trade-entity-button:focus-visible,.trade-team-button:focus-visible,.sport-trade-team-button:focus-visible,.nhl-pick-node:is(button):focus-visible{outline:2px solid var(--ui-accent);outline-offset:2px}
@media(pointer:coarse){.trade-date-button,.trade-entity-button,.trade-team-button,.sport-trade-team-button,.nhl-pick-node:is(button){min-height:44px}}
@media(pointer:coarse){.transaction-graph-scope button,.transaction-graph-timeline button,.transaction-graph-asset.is-player{min-height:44px}}
@media(max-width:900px){.transaction-graph-toolbar{align-items:flex-start;flex-direction:column}.transaction-graph-metrics{width:100%;grid-template-columns:repeat(3,1fr)}.transaction-graph-body{grid-template-columns:1fr;grid-template-rows:minmax(140px,30%) minmax(0,1fr)}.transaction-graph-timeline{border-right:0;border-bottom:1px solid var(--ui-stroke-secondary)}.transaction-graph-timeline ol{display:grid;grid-template-columns:repeat(2,minmax(0,1fr))}.transaction-graph-route{grid-template-columns:minmax(105px,1fr) 18px minmax(140px,1.2fr) 18px minmax(105px,1fr)}}
@media(max-width:620px){.transaction-graph-dialog{width:calc(100vw - 12px);max-width:calc(100vw - 12px)!important}.transaction-graph-shell{min-height:calc(100vh - 18px);max-height:calc(100vh - 18px)}.transaction-graph-header,.transaction-graph-detail{padding:12px}.transaction-graph-toolbar{padding:8px 12px}.transaction-graph-timeline ol{grid-template-columns:1fr}.transaction-graph-route{grid-template-columns:1fr}.transaction-graph-arrow{min-height:16px;transform:rotate(90deg)}.transaction-graph-picks{grid-template-columns:1fr}.transaction-graph-footer>div{align-items:stretch;flex-direction:column}.transaction-graph-footer button{width:100%}}
@media(max-width:760px){.trade-player-card{grid-template-columns:58px minmax(0,1fr)}.trade-player-card>img,.trade-player-placeholder{height:58px;width:58px}.trade-comparison-table>header{align-items:flex-start;flex-direction:column}.trade-comparison-table header small{text-align:left}}
@media(max-width:900px){.sport-news-grid{grid-template-columns:1fr}.sport-roster-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.sport-trade-toolbar{align-items:stretch;flex-direction:column}.sport-trade-route,.sport-trade-assets{grid-template-columns:1fr}.sport-trade-route>svg{justify-self:center;transform:rotate(90deg)}.sport-trade-route>span:last-child{justify-content:flex-start;text-align:left}}
@media(max-height:620px){.player-profile-shell{min-height:0}.player-profile-scroll{height:auto}}@media(max-width:760px){.sport-trade-player-action{align-items:stretch;flex-direction:column}.sport-trade-player-action button{width:100%}.trade-intelligence-dialog{width:calc(100vw - 16px)}.trade-intelligence-shell{min-height:0}.trade-intelligence-body{padding:11px}.trade-intelligence-deal{align-items:flex-start;flex-wrap:wrap}.trade-intelligence-deal-copy{order:2;flex-basis:100%}.trade-player-grid{grid-template-columns:1fr}.trade-comparison-table{min-width:620px}.trade-context-footer>div,.player-profile-dialog-footer>div{align-items:stretch;flex-direction:column}.trade-context-footer button,.player-profile-dialog-footer button{width:100%}.player-profile-dialog{width:calc(100vw - 16px)}.player-profile-dialog-header,.player-profile-dialog-footer{padding-inline:12px}.player-profile-scroll{padding:12px}.player-profile-hero{align-items:flex-start;flex-direction:column}.player-profile-hero>img,.player-profile-placeholder{width:88px;height:88px}.player-facts{grid-template-columns:repeat(2,minmax(0,1fr))}.player-stat-strip,.player-core-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:620px){.nhl-topbar{padding-inline:10px}.nhl-title small{display:none}.nhl-hero{margin-inline:10px;flex-direction:column}.nhl-next-game{width:100%}.nhl-content,.nhl-viewbar{padding-inline:10px}.nhl-ticker{padding-inline:10px}.nhl-team-picker-list{grid-template-columns:1fr}.nhl-choice-grid{grid-template-columns:repeat(4,minmax(0,1fr))}.nhl-secondary-grid{grid-template-columns:1fr}.nhl-feed-banner{align-items:flex-start;flex-wrap:wrap}.nhl-news-grid{grid-template-columns:1fr}.nhl-top-actions button span:not(.sr-only){font-size:0}}
`

const SPORT_OPTIONS = [
  { id: 'nhl', label: 'NHL', emoji: '🏒' },
  ...Object.values(GENERIC_LEAGUES)
]

const DEFAULT_SPORT_PREFS = projectLegacySportPreferences(createDefaultPreferencesV2())

function setSportPrefs(patch) {
  const current = currentSportPreferences()
  const next = typeof patch === 'function' ? patch(current) : { ...current, ...patch }
  let preferences = $preferences.get()
  const leagues = { ...preferences.leagues }
  for (const leagueId of Object.keys(GENERIC_LEAGUES)) {
    leagues[leagueId] = {
      ...leagues[leagueId],
      defaultTeamId: next.favoriteTeams?.[leagueId],
      activeTeamId: next.activeTeams?.[leagueId],
      followedTeamIds: next.followedTeams?.[leagueId],
      openTeamIds: next.openTeams?.[leagueId] || leagues[leagueId].openTeamIds,
      section: next.sections?.[leagueId],
      tradeRange: next.tradeRanges?.[leagueId],
      showPreseason: next.showPreseason?.[leagueId]
    }
  }
  preferences = { ...preferences, activeLeagueId: next.activeSport, dense: next.dense, leagues }
  commitPreferencesV2(preferences)
}

function setActiveSport(activeLeagueId) {
  haptic('tap')
  commitPreferencesV2({ ...$preferences.get(), activeLeagueId })
}

function setGenericTeam(leagueId, teamId) {
  updateLeaguePreferences(leagueId, current => ({
    ...current,
    activeTeamId: teamId,
    openTeamIds: teamId === current.defaultTeamId ? current.openTeamIds : [...new Set([...current.openTeamIds, teamId])]
  }))
}

function setGenericFavorite(leagueId, teamId) {
  updateLeaguePreferences(leagueId, current => ({
    ...current,
    defaultTeamId: teamId,
    followedTeamIds: current.followedTeamIds.filter(id => id !== teamId),
    openTeamIds: current.openTeamIds.filter(id => id !== teamId)
  }))
}

function toggleGenericFollow(leagueId, teamId) {
  const current = $preferences.get().leagues[leagueId]
  if (!current || current.defaultTeamId === teamId) return
  const followedTeamIds = current.followedTeamIds.includes(teamId) ? current.followedTeamIds.filter(id => id !== teamId) : [...current.followedTeamIds, teamId].slice(0, 8)
  updateLeaguePreferences(leagueId, { followedTeamIds })
}

function setGenericSection(leagueId, section) {
  updateLeaguePreferences(leagueId, { section })
}

function setGenericTradeRange(leagueId, tradeRange) {
  updateLeaguePreferences(leagueId, { tradeRange })
}

function SportSwitcher({ compact = false, onOpenMySports, onOpenPlayerSearch }) {
  const prefs = useSportPreferences()
  return jsx('nav', {
    'aria-label': 'Sports',
    className: cn('sport-switcher', compact && 'is-compact'),
    children: [
      ...SPORT_OPTIONS.map(sport => jsxs('button', {
        'aria-current': prefs.activeSport === sport.id ? 'page' : undefined,
        className: cn('sport-switch', prefs.activeSport === sport.id && 'is-active'),
        onClick: () => setActiveSport(sport.id),
        type: 'button',
        children: [jsx('span', { 'aria-hidden': true, children: sport.emoji }), jsx('strong', { children: sport.label })]
      }, sport.id)),
      jsx(IconButton, { label: 'Search players', onClick: onOpenPlayerSearch, children: jsx(Search, { className: 'size-3.5' }) }),
      jsx(IconButton, { label: 'My Sports across leagues', onClick: onOpenMySports, children: jsx(Bookmark, { className: 'size-3.5' }) })
    ]
  })
}

async function fetchEspn(url) {
  const controller = new AbortController()
  const timer = window.setTimeout(() => controller.abort(), 15000)
  try {
    const response = await fetch(url, { signal: controller.signal })
    if (!response.ok) {
      const error = new Error(`Sports data request failed (${response.status})`)
      error.status = response.status
      throw error
    }
    return await response.json()
  } finally {
    window.clearTimeout(timer)
  }
}

function espnBase(league) {
  return `https://site.api.espn.com/apis/site/v2/sports/${league.sport}/${league.league}`
}

function useGenericScoreboard(league) {
  return useLeagueScoreboard(league.id)
}

function useGenericSchedule(league, teamId) {
  const adapter = leagueAdapter(league.id)
  return useQuery({
    queryKey: [ID, 'team-schedule', league.id, teamId],
    queryFn: async () => adapter.normalizeSchedule(await fetchEspn(adapter.scheduleUrl(teamId))),
    staleTime: 2 * 60 * 1000,
    gcTime: 30 * 60 * 1000,
    refetchOnWindowFocus: 'always',
    refetchOnReconnect: 'always',
    retry: 2
  })
}

function genericArticleMatchesTeam(article, league, teamId) {
  const id = String(teamId)
  const categorized = (article?.categories || []).some(category => category?.type === 'team' && (String(category.teamId || '') === id || String(category.uid || '').endsWith(`~t:${id}`)))
  if (categorized) return true
  const team = genericTeam(league.id, id)
  const text = `${article?.headline || ''} ${article?.description || ''}`.toLowerCase()
  return [team?.name, team?.short, team?.location].filter(alias => alias && alias.length >= 4).some(alias => text.includes(alias.toLowerCase()))
}

function useGenericNews(league, teamId) {
  return useQuery({
    queryKey: [ID, league.id, 'news', teamId],
    queryFn: async () => {
      const data = await fetchEspn(`${espnBase(league)}/news?team=${teamId}&limit=40`)
      return { ...data, articles: (data.articles || []).filter(article => genericArticleMatchesTeam(article, league, teamId)) }
    },
    staleTime: 10 * 60 * 1000,
    retry: 2
  })
}

function useGenericRoster(league, teamId) {
  return useQuery({
    queryKey: [ID, league.id, 'roster', teamId],
    queryFn: () => fetchEspn(`${espnBase(league)}/teams/${teamId}/roster`),
    staleTime: 6 * 60 * 60 * 1000,
    retry: 1
  })
}

function useGenericStandings(league, season) {
  return useQuery({
    queryKey: [ID, league.id, 'standings', season],
    queryFn: async () => {
      const base = `https://site.api.espn.com/apis/v2/sports/${league.sport}/${league.league}/standings`
      const current = await fetchEspn(`${base}?season=${season}`)
      if (flattenStandingEntries(current).some(group => group.entries.length)) return current
      const previous = await fetchEspn(`${base}?season=${season - 1}`)
      return { ...previous, sportTrackerSeason: season - 1, sportTrackerFallback: true }
    },
    staleTime: 10 * 60 * 1000,
    retry: 2
  })
}

function genericTeam(leagueId, teamId) {
  return GENERIC_TEAMS[leagueId]?.find(team => team.id === String(teamId))
}

function GenericTeamMark({ team, size = 'md' }) {
  return team?.logo
    ? jsx('img', { alt: '', className: cn('sport-team-logo', `is-${size}`), loading: 'lazy', src: team.logo })
    : jsx('span', { className: cn('sport-team-logo sport-team-fallback', `is-${size}`), children: team?.abbr || '?' })
}

function eventCompetition(event) {
  return event?.competitors ? { competitors: event.competitors } : event?.competitions?.[0] || {}
}

function eventCompetitors(event) {
  return event?.competitors || eventCompetition(event).competitors || []
}

function eventTeam(event, teamId) {
  return eventCompetitors(event).find(item => item.providerTeamId === String(teamId) || item.teamId === String(teamId) || String(item.team?.id) === String(teamId))
}

function eventOpponent(event, teamId) {
  const own = eventTeam(event, teamId)
  return eventCompetitors(event).find(item => item.teamId !== own?.teamId)
}

function eventState(event) {
  if (event?.phase) return event.phase === 'final' ? 'post' : event.status?.active ? 'in' : 'pre'
  return event?.status?.type?.state || eventCompetition(event)?.status?.type?.state || 'pre'
}

function eventStatus(event) {
  return event?.status?.detail || event?.status?.type?.shortDetail || event?.status?.type?.detail || eventCompetition(event)?.status?.type?.shortDetail || ''
}

function eventLink(event) {
  if (event?.links?.web) return safePublicHttpsUrl(event.links.web)
  const link = event?.links?.find?.(item => /gamecast|summary/i.test((item.rel || []).join(' '))) || event?.links?.[0]
  return safePublicHttpsUrl(link?.href)
}

function teamRecord(competitor) {
  return competitor?.records?.find(record => record.type === 'total')?.summary || competitor?.records?.[0]?.summary || ''
}

function statValue(entry, names, fallback = '—') {
  const stats = entry?.stats || []
  const stat = stats.find(item => names.includes(item.name) || names.includes(item.abbreviation))
  return stat?.displayValue ?? stat?.value ?? fallback
}

function flattenStandingEntries(data) {
  const groups = []
  const walk = node => {
    const entries = node?.standings?.entries || []
    if (entries.length) groups.push({ name: node.name || node.abbreviation || 'Standings', entries })
    for (const child of node?.children || []) walk(child)
  }
  walk(data)
  return groups
}


function playerText(value) {
  if (value == null || value === '') return '—'
  if (typeof value === 'object') return local(value) || value.displayName || value.name || '—'
  return String(value)
}

function playerJersey(value) {
  const jersey = String(value || '').replace(/^#+/, '').trim()
  return jersey ? `#${jersey}` : ''
}

function titleCaseStat(value) {
  return String(value || 'Statistics').replace(/[-_]/g, ' ').replace(/\b\w/g, character => character.toUpperCase())
}

function formatNhlSeason(value) {
  const season = String(value || '')
  return season.length === 8 ? `${season.slice(0, 4)}–${season.slice(6)}` : season || '—'
}

async function loadPlayerProfile(selection) {
  if (selection.kind === 'nhl') {
    try {
      const landing = await fetchJson(`${API}/player/${selection.id}/landing`)
      return { kind: 'nhl', landing }
    } catch (officialError) {
      const namePart = value => typeof value === 'string' ? value : value?.default || value?.en || ''
      const player = selection.player || {}
      const name = String(player.displayName || player.fullName || `${namePart(player.firstName)} ${namePart(player.lastName)}`).trim()
      if (!name) throw officialError
      const resolved = await resolveEspnTradeSelection({ id: null, name }, NHL_ESPN_LEAGUE)
      if (!resolved || resolved.unresolved) throw new Error(resolved?.reason || 'No renderer-safe NHL player identity was found.')
      return loadPlayerProfile(resolved)
    }
  }
  const { league, id } = selection
  const playerBase = `https://site.web.api.espn.com/apis/common/v3/sports/${league.sport}/${league.league}/athletes/${id}`
  const statsUrl = league.id === 'mls'
    ? `https://site.web.api.espn.com/apis/common/v3/sports/soccer/athletes/${id}/stats?league=${league.league}`
    : `${playerBase}/stats`
  const coreUrl = `https://sports.core.api.espn.com/v2/sports/${league.sport}/leagues/${league.league}/athletes/${id}/statistics?lang=en&region=us`
  const [profileResult, statsResult, overviewResult, coreResult] = await Promise.allSettled([
    fetchEspn(playerBase),
    fetchEspn(statsUrl),
    fetchEspn(`${playerBase}/overview`),
    fetchEspn(coreUrl)
  ])
  const read = result => result.status === 'fulfilled' ? result.value : null
  const data = { kind: 'espn', profile: read(profileResult), stats: read(statsResult), overview: read(overviewResult), core: read(coreResult) }
  if (!data.profile && !data.stats && !data.overview && !data.core) throw new Error('No player profile source responded.')
  return data
}

function usePlayerProfile(selection, open) {
  return useQuery({
    queryKey: [ID, 'player-profile', selection?.kind || 'none', selection?.league?.id || 'nhl', String(selection?.id || '')],
    queryFn: () => loadPlayerProfile(selection),
    enabled: Boolean(open && selection?.id),
    staleTime: 30 * 60 * 1000,
    retry: 1
  })
}

function PlayerFacts({ items }) {
  const visible = items.filter(item => item.value != null && item.value !== '' && item.value !== '—')
  if (!visible.length) return null
  return jsx('dl', { className: 'player-facts', children: visible.map(item => jsxs('div', { children: [jsx('dt', { children: item.label }), jsx('dd', { children: playerText(item.value) })] }, item.label)) })
}

function PlayerStatStrip({ title, stats }) {
  const visible = (stats || []).filter(stat => stat && stat.displayValue != null)
  if (!visible.length) return null
  return jsxs('section', { className: 'player-profile-section', children: [jsx('h3', { children: title }), jsx('div', { className: 'player-stat-strip', children: visible.map(stat => jsxs('div', { title: stat.description || stat.displayName, children: [jsx('small', { children: stat.shortDisplayName || stat.abbreviation || stat.displayName }), jsx('strong', { children: stat.displayValue }), stat.rankDisplayValue ? jsx('span', { children: stat.rankDisplayValue }) : null] }, stat.name || stat.displayName)) })] })
}

function EspnCareerTable({ category, league }) {
  const rows = category.statistics || []
  if (!rows.length) return null
  const labels = category.labels || []
  const names = category.displayNames || labels
  const totalRow = Array.isArray(category.totals) && category.totals.length ? category.totals : null
  return jsxs('section', { className: 'player-profile-section player-career-table', children: [
    jsxs('div', { className: 'player-section-title', children: [jsx('h3', { children: titleCaseStat(category.displayName || category.name) }), jsx('span', { children: `${rows.length} season${rows.length === 1 ? '' : 's'}` })] }),
    jsx('div', { className: 'player-table-scroll', children: jsxs('table', { children: [
      jsx('caption', { className: 'sr-only', children: `${titleCaseStat(category.displayName || category.name)} statistics by season and team` }),
      jsx('thead', { children: jsxs('tr', { children: [jsx('th', { scope: 'col', children: 'Season' }), jsx('th', { scope: 'col', children: 'Team' }), ...labels.map((label, index) => jsx('th', { scope: 'col', title: names[index] || label, children: label }, `${label}-${index}`))] }) }),
      jsxs('tbody', { children: [
        ...rows.map((row, rowIndex) => {
          const team = genericTeam(league.id, row.teamId)
          return jsxs('tr', { children: [jsx('th', { scope: 'row', children: row.season?.displayName || row.season?.year || '—' }), jsx('td', { children: team?.abbr || row.teamSlug || '—' }), ...(row.stats || []).map((value, index) => jsx('td', { children: playerText(value) }, index))] }, `${row.season?.year || rowIndex}-${row.teamId || row.teamSlug || ''}-${rowIndex}`)
        }),
        totalRow ? jsxs('tr', { className: 'is-total', children: [jsx('th', { scope: 'row', children: 'Career' }), jsx('td', { children: 'TOTAL' }), ...totalRow.map((value, index) => jsx('td', { children: playerText(value) }, index))] }) : null
      ] })
    ] }) }),
    jsx('p', { className: 'player-table-note', children: 'Scroll horizontally to inspect every available statistic.' })
  ] })
}

function CoreCareerLedger({ core }) {
  const categories = core?.splits?.categories || []
  if (!categories.length) return null
  return jsxs('section', { className: 'player-profile-section', children: [
    jsxs('div', { className: 'player-section-title', children: [jsx('h3', { children: 'Complete career metric ledger' }), jsx('span', { children: 'Every available ESPN career total' })] }),
    jsx('div', { className: 'player-core-ledger', children: categories.map((category, index) => jsxs('details', { open: index === 0, children: [
      jsxs('summary', { children: [jsx('strong', { children: category.displayName || titleCaseStat(category.name) }), jsx('span', { children: `${(category.stats || []).length} metrics` })] }),
      category.summary ? jsx('p', { children: category.summary }) : null,
      jsx('div', { className: 'player-core-grid', children: (category.stats || []).map(stat => jsxs('div', { title: stat.description || stat.displayName, children: [jsx('small', { children: stat.shortDisplayName || stat.abbreviation || stat.displayName }), jsx('strong', { children: playerText(stat.displayValue) }), jsx('span', { children: stat.displayName })] }, stat.name || stat.displayName)) })
    ] }, category.name || category.displayName)) })
  ] })
}

function PlayerAwards({ awards, nhl = false }) {
  if (!awards?.length) return null
  return jsxs('section', { className: 'player-profile-section', children: [jsx('h3', { children: 'Awards and honours' }), jsx('div', { className: 'player-awards', children: awards.map((award, index) => {
    const name = nhl ? local(award.trophy) : award.name
    const seasons = nhl ? (award.seasons || []).map(item => formatNhlSeason(item.seasonId)).join(', ') : (award.seasons || []).join(', ')
    return jsxs('div', { children: [jsx(CheckCircle2, { className: 'size-4' }), jsxs('span', { children: [jsx('strong', { children: name || 'Award' }), jsx('small', { children: [award.displayCount, seasons].filter(Boolean).join(' · ') })] })] }, `${name}-${index}`)
  }) })] })
}

function EspnPlayerProfile({ data, selection }) {
  const athlete = data.profile?.athlete || selection.player || {}
  const team = athlete.team || {}
  const summary = athlete.statsSummary || {}
  const careerCategories = data.stats?.categories || []
  const facts = [
    { label: 'Born', value: [athlete.displayDOB, athlete.age ? `Age ${athlete.age}` : ''].filter(Boolean).join(' · ') },
    { label: 'Birthplace', value: athlete.displayBirthPlace },
    { label: 'Height', value: athlete.displayHeight },
    { label: 'Weight', value: athlete.displayWeight },
    { label: 'Experience', value: athlete.displayExperience },
    { label: 'Draft', value: athlete.displayDraft },
    { label: 'College / academy', value: athlete.college?.name || athlete.college?.displayName },
    { label: 'Bats / throws', value: athlete.displayBatsThrows },
    { label: 'Citizenship', value: athlete.citizenshipCountry?.displayName || athlete.citizenship },
    { label: 'Status', value: athlete.status?.name || athlete.status?.type || (athlete.active === true ? 'Active' : athlete.active === false ? 'Inactive' : 'Status unavailable') }
  ]
  return jsxs('div', { className: 'player-profile-body', children: [
    jsxs('section', { className: 'player-profile-hero', children: [
      athlete.headshot?.href || selection.player?.headshot?.href ? jsx('img', { alt: '', src: athlete.headshot?.href || selection.player.headshot.href }) : jsx('div', { className: 'player-profile-placeholder', children: jsx(Users, { className: 'size-8' }) }),
      jsxs('div', { className: 'player-profile-identity', children: [jsx('span', { children: `${selection.league.label} player profile` }), jsx('h2', { children: athlete.displayName || athlete.fullName || selection.player?.displayName || 'Player' }), jsx('p', { children: [athlete.position?.displayName || athlete.position?.abbreviation, playerJersey(athlete.displayJersey || athlete.jersey), team.displayName].filter(Boolean).join(' · ') }), team.logos?.[0]?.href ? jsx('img', { className: 'player-profile-team-logo', alt: '', src: team.logos[0].href }) : null] })
    ] }),
    jsx(PlayerFacts, { items: facts }),
    jsx(PlayerStatStrip, { title: summary.displayName || 'Current season snapshot', stats: summary.statistics }),
    careerCategories.length ? jsxs('section', { className: 'player-profile-tables', children: [jsx('div', { className: 'player-section-title', children: jsx('h3', { children: 'Career statistics by season' }) }), ...careerCategories.map((category, index) => jsx(EspnCareerTable, { category, league: selection.league }, category.name || `${category.displayName}-${index}`))] }) : jsx('section', { className: 'player-profile-section player-data-note', children: 'Season-by-season tables are unavailable for this player; the complete career ledger below contains all returned totals.' }),
    jsx(CoreCareerLedger, { core: data.core }),
    jsx(PlayerAwards, { awards: data.overview?.awards }),
    jsx('section', { className: 'player-profile-source', children: jsxs('span', { children: [jsx(CheckCircle2, { className: 'size-4' }), `Profile, season tables, and complete career metrics are rendered inside SportTracker from public ESPN player feeds. No external page is required.`] }) })
  ] })
}

const NHL_STAT_LABELS = {
  gamesPlayed: 'GP', gamesStarted: 'GS', goals: 'G', assists: 'A', points: 'PTS', plusMinus: '+/−', pim: 'PIM', shots: 'S', shootingPctg: 'S%', powerPlayGoals: 'PPG', powerPlayPoints: 'PPP', shorthandedGoals: 'SHG', shorthandedPoints: 'SHP', gameWinningGoals: 'GWG', otGoals: 'OTG', avgToi: 'TOI', faceoffWinningPctg: 'FO%', wins: 'W', losses: 'L', ties: 'T', otLosses: 'OTL', goalsAgainstAvg: 'GAA', savePctg: 'SV%', shotsAgainst: 'SA', saves: 'SV', shutouts: 'SO', goalsAgainst: 'GA'
}

function formatNhlStat(key, value) {
  if (value == null) return '—'
  if (/Pctg$/.test(key) && typeof value === 'number') return value.toFixed(3).replace(/^0/, '')
  if (typeof value === 'number' && !Number.isInteger(value)) return value.toFixed(2)
  return playerText(value)
}

function NhlSeasonTable({ landing }) {
  const rows = landing.seasonTotals || []
  if (!rows.length) return null
  const preferred = ['gamesPlayed', 'gamesStarted', 'goals', 'assists', 'points', 'plusMinus', 'pim', 'shots', 'shootingPctg', 'powerPlayGoals', 'powerPlayPoints', 'shorthandedGoals', 'shorthandedPoints', 'gameWinningGoals', 'avgToi', 'faceoffWinningPctg', 'wins', 'losses', 'ties', 'otLosses', 'goalsAgainstAvg', 'savePctg', 'shotsAgainst', 'saves', 'shutouts', 'goalsAgainst']
  const ignored = new Set(['season', 'sequence', 'teamName', 'leagueAbbrev', 'gameTypeId'])
  const available = new Set(rows.flatMap(row => Object.keys(row)).filter(key => !ignored.has(key) && typeof rows.find(item => item[key] != null)?.[key] !== 'object'))
  const columns = [...preferred.filter(key => available.has(key)), ...[...available].filter(key => !preferred.includes(key)).sort()]
  return jsxs('section', { className: 'player-profile-section player-career-table', children: [
    jsxs('div', { className: 'player-section-title', children: [jsx('h3', { children: 'Complete playing history' }), jsx('span', { children: `${rows.length} team-season records across all returned leagues` })] }),
    jsx('div', { className: 'player-table-scroll', children: jsxs('table', { children: [
      jsx('caption', { className: 'sr-only', children: 'Complete NHL playing history by season, league, team, and game type' }),
      jsx('thead', { children: jsxs('tr', { children: [jsx('th', { scope: 'col', children: 'Season' }), jsx('th', { scope: 'col', children: 'League' }), jsx('th', { scope: 'col', children: 'Team' }), jsx('th', { scope: 'col', children: 'Type' }), ...columns.map(key => jsx('th', { scope: 'col', title: titleCaseStat(key), children: NHL_STAT_LABELS[key] || titleCaseStat(key) }, key))] }) }),
      jsx('tbody', { children: rows.map((row, index) => jsxs('tr', { children: [jsx('th', { scope: 'row', children: formatNhlSeason(row.season) }), jsx('td', { children: row.leagueAbbrev || '—' }), jsx('td', { children: local(row.teamName) || '—' }), jsx('td', { children: row.gameTypeId === 3 ? 'Playoffs' : row.gameTypeId === 2 ? 'Regular' : `Type ${row.gameTypeId || '—'}` }), ...columns.map(key => jsx('td', { children: formatNhlStat(key, row[key]) }, key))] }, `${row.season}-${row.sequence || index}-${row.leagueAbbrev}`)) })
    ] }) }),
    jsx('p', { className: 'player-table-note', children: 'Includes every season and league supplied by the official NHL player record. Scroll horizontally for all columns.' })
  ] })
}

function NhlCareerTotals({ totals }) {
  const groups = [['Regular season', totals?.regularSeason], ['Playoffs', totals?.playoffs]].filter(([, stats]) => stats)
  if (!groups.length) return null
  return jsxs('section', { className: 'player-profile-section', children: [jsx('h3', { children: 'NHL career totals' }), jsx('div', { className: 'player-career-total-groups', children: groups.map(([label, stats]) => jsxs('div', { children: [jsx('strong', { children: label }), jsx('div', { className: 'player-core-grid', children: Object.entries(stats).map(([key, value]) => jsxs('div', { children: [jsx('small', { children: NHL_STAT_LABELS[key] || titleCaseStat(key) }), jsx('strong', { children: formatNhlStat(key, value) }), jsx('span', { children: titleCaseStat(key) })] }, key)) })] }, label)) })] })
}

function NhlPlayerProfile({ data, selection }) {
  const landing = data.landing || {}
  const name = `${local(landing.firstName) || selection.player?.firstName || ''} ${local(landing.lastName) || selection.player?.lastName || ''}`.trim()
  const place = [local(landing.birthCity), local(landing.birthStateProvince), landing.birthCountry].filter(Boolean).join(', ')
  const draft = landing.draftDetails ? `${landing.draftDetails.year} · ${landing.draftDetails.teamAbbrev} · Round ${landing.draftDetails.round}, pick ${landing.draftDetails.overallPick} overall` : null
  const facts = [
    { label: 'Born', value: landing.birthDate },
    { label: 'Birthplace', value: place },
    { label: 'Height', value: landing.heightInInches ? `${Math.floor(landing.heightInInches / 12)}′${landing.heightInInches % 12}″ · ${landing.heightInCentimeters} cm` : null },
    { label: 'Weight', value: landing.weightInPounds ? `${landing.weightInPounds} lb · ${landing.weightInKilograms} kg` : null },
    { label: 'Shoots / catches', value: landing.shootsCatches },
    { label: 'Draft', value: draft },
    { label: 'Status', value: landing.isActive === true ? 'Active' : landing.isActive === false ? 'Inactive' : 'Status unavailable' }
  ]
  const featured = landing.featuredStats?.regularSeason?.subSeason || {}
  const featuredStats = Object.entries(featured).map(([key, value]) => ({ name: key, displayName: titleCaseStat(key), shortDisplayName: NHL_STAT_LABELS[key] || titleCaseStat(key), displayValue: formatNhlStat(key, value) }))
  return jsxs('div', { className: 'player-profile-body', children: [
    jsxs('section', { className: 'player-profile-hero', children: [
      landing.headshot || selection.player?.headshot ? jsx('img', { alt: '', src: landing.headshot || selection.player.headshot }) : jsx('div', { className: 'player-profile-placeholder', children: jsx(Users, { className: 'size-8' }) }),
      jsxs('div', { className: 'player-profile-identity', children: [jsx('span', { children: 'Official NHL player profile' }), jsx('h2', { children: name || 'NHL player' }), jsx('p', { children: [landing.position, landing.sweaterNumber ? `#${landing.sweaterNumber}` : '', local(landing.fullTeamName)].filter(Boolean).join(' · ') }), landing.teamLogo ? jsx('img', { className: 'player-profile-team-logo', alt: '', src: landing.teamLogo }) : null] })
    ] }),
    jsx(PlayerFacts, { items: facts }),
    jsx(PlayerStatStrip, { title: `${formatNhlSeason(landing.featuredStats?.season)} regular season`, stats: featuredStats }),
    jsx(NhlCareerTotals, { totals: landing.careerTotals }),
    jsx(NhlSeasonTable, { landing }),
    jsx(PlayerAwards, { awards: landing.awards, nhl: true }),
    jsx('section', { className: 'player-profile-source', children: jsxs('span', { children: [jsx(CheckCircle2, { className: 'size-4' }), 'Biography, full playing history, current-season statistics, NHL career totals, and awards are rendered inside SportTracker from the official NHL player API.'] }) })
  ] })
}

function PlayerProfileContent({ selection, onClose, closeLabel = 'Close player profile', enabled = true }) {
  const query = usePlayerProfile(selection, enabled)
  const retry = () => queryClient.invalidateQueries({ queryKey: [ID, 'player-profile', selection?.kind || 'none', selection?.league?.id || 'nhl', String(selection?.id || '')] })
  return jsxs('div', { className: 'player-profile-shell', children: [
    jsx(DialogHeader, { className: 'player-profile-dialog-header', children: jsxs('div', { children: [jsx(DialogTitle, { children: 'Player profile and statistics' }), jsx(DialogDescription, { children: 'Complete available biography, season history, career totals, and sport-specific metrics—without leaving SportTracker.' })] }) }),
    jsx(ScrollArea, { className: 'player-profile-scroll', children: query.isLoading ? jsxs('div', { className: 'player-profile-loading', children: [jsx(LoadingBlock, { className: 'h-36' }), jsx(LoadingBlock, { className: 'h-28' }), jsx(LoadingBlock, { className: 'h-72' })] }) : query.isError ? jsx('div', { className: 'player-profile-error', children: jsx(DataError, { onRetry: retry }) }) : query.data?.kind === 'nhl' ? jsx(NhlPlayerProfile, { data: query.data, selection }) : query.data ? jsx(EspnPlayerProfile, { data: query.data, selection }) : null }),
    jsx(DialogFooter, { className: 'player-profile-dialog-footer', children: jsxs('div', { children: [jsx('small', { children: 'SportTracker displays source-backed data only; unavailable fields remain blank rather than being inferred.' }), jsx(Button, { onClick: onClose, children: closeLabel })] }) })
  ] })
}

function PlayerProfileDialog({ selection, open, onOpenChange, closeLabel = 'Close player profile' }) {
  return jsx(Dialog, { open, onOpenChange, children: jsx(DialogContent, { className: 'player-profile-dialog max-w-6xl p-0', children: jsx(PlayerProfileContent, { selection, onClose: () => onOpenChange(false), closeLabel, enabled: open }) }) })
}

function NhlTeamQuickView({ open, onOpenChange, team, context }) {
  const standings = useStandings()
  const canonical = TEAM_BY_ABBR[team?.abbr]
  const row = (standings.data?.standings || []).find(item => local(item.teamAbbrev) === team?.abbr)
  const record = row ? `${row.wins}-${row.losses}-${row.otLosses} · ${row.points} points` : 'Current standing unavailable'
  return jsx(Dialog, { open, onOpenChange, children: jsx(DialogContent, { className: 'trade-context-dialog max-w-xl p-0', children: jsxs('div', { className: 'trade-context-shell', children: [
    jsx(DialogHeader, { className: 'trade-context-header', children: jsxs('div', { children: [jsx(DialogTitle, { children: 'Team intelligence' }), jsx(DialogDescription, { children: `${context?.role || 'Trade participant'} · current team context, separate from the historical transaction date.` })] }) }),
    jsxs('div', { className: 'trade-context-body', children: [
      jsxs('section', { className: 'trade-team-quick-identity', children: [jsx(TeamMark, { abbr: team?.abbr, size: 'lg' }), jsxs('span', { children: [jsx('small', { children: 'NHL TEAM' }), jsx('h3', { children: canonical?.name || team?.name || team?.abbr }), jsx('p', { children: record })] })] }),
      context?.description ? jsxs('section', { className: 'trade-context-evidence', children: [jsx('small', { children: 'TRANSACTION CONTEXT' }), jsx('p', { children: context.description })] }) : null
    ] }),
    jsx(DialogFooter, { className: 'trade-context-footer', children: jsxs('div', { children: [jsx(Button, { onClick: () => { openTeam(team.abbr); setPrefs({ section: 'overview' }); onOpenChange(false) }, disabled: !canonical, children: 'Open team workspace' }), jsx(Button, { onClick: () => onOpenChange(false), variant: 'outline', children: 'Close' })] }) })
  ] }) }) })
}

function GenericTeamQuickView({ open, onOpenChange, team, league, context }) {
  const canonical = genericTeam(league.id, team?.id)
  const query = useQuery({
    queryKey: [ID, league.id, 'team-intelligence', canonical?.id || 'unresolved'],
    queryFn: () => fetchEspn(`${espnBase(league)}/teams/${canonical.id}`),
    enabled: Boolean(open && canonical),
    staleTime: 24 * 60 * 60 * 1000,
    retry: 1
  })
  const provider = query.data?.team || {}
  const record = provider.record?.items?.find(item => item.type === 'total')?.summary || provider.record?.items?.[0]?.summary || 'Current record unavailable'
  return jsx(Dialog, { open, onOpenChange, children: jsx(DialogContent, { className: 'trade-context-dialog max-w-xl p-0', children: jsxs('div', { className: 'trade-context-shell', children: [
    jsx(DialogHeader, { className: 'trade-context-header', children: jsxs('div', { children: [jsx(DialogTitle, { children: 'Team intelligence' }), jsx(DialogDescription, { children: `${context?.role || 'Trade participant'} · current ${league.label} context, separate from the historical transaction date.` })] }) }),
    jsxs('div', { className: 'trade-context-body', children: [
      jsxs('section', { className: 'trade-team-quick-identity', children: [canonical ? jsx(GenericTeamMark, { size: 'lg', team: canonical }) : jsx('span', { className: 'sport-team-logo sport-team-fallback is-lg', children: '?' }), jsxs('span', { children: [jsx('small', { children: `${league.label} TEAM` }), jsx('h3', { children: canonical?.name || team?.name || 'Unresolved club' }), jsx('p', { children: query.isLoading ? 'Loading current record…' : record })] })] }),
      context?.description ? jsxs('section', { className: 'trade-context-evidence', children: [jsx('small', { children: 'TRANSACTION CONTEXT' }), jsx('p', { children: context.description })] }) : null,
      !canonical ? jsx('p', { className: 'trade-comparison-note', children: 'This source club does not map to one bundled league identity, so SportTracker will not navigate to an approximate team.' }) : null
    ] }),
    jsx(DialogFooter, { className: 'trade-context-footer', children: jsxs('div', { children: [jsx(Button, { onClick: () => { setActiveSport(league.id); setGenericTeam(league.id, canonical.id); setGenericSection(league.id, 'overview'); onOpenChange(false) }, disabled: !canonical, children: 'Open team workspace' }), jsx(Button, { onClick: () => onOpenChange(false), variant: 'outline', children: 'Close' })] }) })
  ] }) }) })
}

function TeamQuickViewDialog(props) {
  return props.league?.id === 'nhl' ? jsx(NhlTeamQuickView, props) : jsx(GenericTeamQuickView, props)
}

function TradeContextDialog({ context, open, onOpenChange }) {
  if (!context) return null
  const title = context.kind === 'evidence' ? 'Evidence and provenance' : context.kind === 'date' ? 'Transaction date context' : context.kind === 'metric' ? 'Metric detail' : context.kind === 'status' ? 'Current status detail' : 'Asset detail'
  return jsx(Dialog, { open, onOpenChange, children: jsx(DialogContent, { className: 'trade-context-dialog max-w-2xl p-0', children: jsxs('div', { className: 'trade-context-shell', children: [
    jsx(DialogHeader, { className: 'trade-context-header', children: jsxs('div', { children: [jsx(DialogTitle, { children: title }), jsx(DialogDescription, { children: context.subtitle || 'Source-backed transaction context inside SportTracker.' })] }) }),
    jsxs('div', { className: 'trade-context-body', children: [
      context.label ? jsxs('section', { className: 'trade-context-highlight', children: [jsx('small', { children: context.type || 'SOURCE RECORD' }), jsx('strong', { children: context.label })] }) : null,
      context.date ? jsxs('section', { className: 'trade-context-evidence', children: [jsx('small', { children: 'RECORDED DATE' }), jsx('p', { children: formatDate(context.date, { year: 'numeric', month: 'long', day: 'numeric' }) }), context.kind === 'date' ? jsx('p', { children: 'This is the source-recorded transaction date. Player status and statistics elsewhere in SportTracker are current or latest available—not historical values from this date.' }) : null] }) : null,
      context.raw || context.description ? jsxs('section', { className: 'trade-context-evidence', children: [jsx('small', { children: context.evidenceLabel || (context.kind === 'evidence' ? 'VERBATIM SOURCE EVIDENCE' : 'EXACT SOURCE WORDING') }), jsx('p', { children: context.raw || context.description })] }) : null,
      context.direction ? jsxs('section', { className: 'trade-context-evidence', children: [jsx('small', { children: 'MOVEMENT' }), jsx('p', { children: context.direction })] }) : null,
      context.note ? jsx('p', { className: 'trade-comparison-note', children: context.note }) : null,
      context.source ? jsxs('section', { className: 'trade-context-provenance', children: [jsx(CheckCircle2, { className: 'size-4' }), jsxs('span', { children: [jsx('strong', { children: context.source }), jsx('small', { children: context.confidence || 'Source-backed record' })] })] }) : null
    ] }),
    jsx(DialogFooter, { className: 'trade-context-footer', children: jsxs('div', { children: [context.sourceUrl ? jsx(Button, { onClick: () => openExternal(context.sourceUrl), variant: 'outline', children: 'Open publisher source ↗' }) : null, jsx(Button, { onClick: () => onOpenChange(false), children: 'Back to trade' })] }) })
  ] }) }) })
}

function canonicalTradeName(value) {
  return String(value || '')
    .normalize('NFKD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()
    .replace(/[’']/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .replace(/\b(?:jr|sr|ii|iii|iv)\b$/i, '')
    .trim()
}

function exactTradeIdentityName(value) {
  return String(value || '')
    .normalize('NFC')
    .toLocaleLowerCase('en-US')
    .replace(/[’`]/g, "'")
    .replace(/\./g, '')
    .replace(/\s+/g, ' ')
    .trim()
}

function tradeParticipantKey(participant) {
  return `${participant.kind || 'espn'}:${participant.id || participant.sourceId || exactTradeIdentityName(participant.name)}:${participant.role || ''}`
}

function foldedTradeSurname(value) {
  return exactTradeIdentityName(value)
}

function tradePlayerSurname(value) {
  const words = exactTradeIdentityName(value).split(' ').filter(Boolean)
  if (/^(?:jr|sr|ii|iii|iv)$/.test(words.at(-1) || '')) words.pop()
  return words.at(-1) || ''
}

function tradeAssetChunks(value) {
  return String(value || '').split(/\s*[,;]\s*|\s+and\s+/i).map(chunk => chunk.trim()).filter(Boolean)
}

function bareTradeAssetIdentity(value) {
  return String(value || '')
    .replace(/^(?:an?|the)\s+/i, '')
    .replace(/^(?:acquired|received|sent|traded)\s+/i, '')
    .replace(TRADE_POSITION_PREFIX, '')
    .trim()
}

function uniqueOfficialNhlPlayerSearch(rows, name) {
  const wanted = exactTradeIdentityName(name)
  const surnameOnly = !wanted.includes(' ')
  const matches = new Map((Array.isArray(rows) ? rows : []).flatMap(row => {
    const id = String(row?.playerId || '').trim()
    const officialName = exactTradeIdentityName(row?.name)
    const surname = officialName.split(' ').at(-1) || ''
    return id && (officialName === wanted || (surnameOnly && surname === wanted)) ? [[id, row]] : []
  }))
  if (matches.size !== 1) return null
  const [id, row] = matches.entries().next().value
  return { kind: 'nhl', id, name: String(row.name).trim(), position: String(row.positionCode || '').trim(), confidence: 'Exact official NHL player search identity' }
}

function officialTradeSlugNameForSurname(story, surname) {
  const wanted = exactTradeIdentityName(surname)
  for (const value of [story?.slug, storyUrl(story), story?.sourceUrl, story?.url]) {
    const slug = String(value || '').split('/').filter(Boolean).at(-1)?.toLowerCase() || ''
    const subject = slug.match(/^([a-z]+(?:-[a-z]+){1,3})-traded(?:-|$)/)?.[1]
    if (!subject) continue
    const words = subject.split('-')
    if (exactTradeIdentityName(words.at(-1)) === wanted) return words.map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')
  }
  const embeddedSubjects = [...JSON.stringify(story || {}).toLowerCase().matchAll(/([a-z]+(?:-[a-z]+){1,3})-traded(?:-|$)/g)].map(match => match[1])
  const matching = [...new Set(embeddedSubjects.filter(subject => exactTradeIdentityName(subject.split('-').at(-1)) === wanted))]
  if (matching.length === 1) return matching[0].split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')
  return ''
}

function officialTradeArticleNameForSurname(story, detail, surname) {
  const wanted = exactTradeIdentityName(surname)
  const escaped = String(surname || '').replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  if (!wanted || !escaped) return ''
  const text = tradeArticleText(story, detail)
  const subjectPattern = /(?:^|[\n.!?]\s+)(?:(?:forwards?|defen[cs]em(?:a|e)n|goalies?|goaltenders?)\s+)?([A-ZÀ-ÖØ-Þ][\p{L}.'’:-]+(?:\s+[A-ZÀ-ÖØ-Þ][\p{L}.'’:-]+){1,3})\s+(?:was|were)\s+traded\b/gu
  const subjectNames = [...text.matchAll(subjectPattern)].map(match => match[1].trim())
    .filter(name => exactTradeIdentityName(name).split(' ').at(-1) === wanted)
  const uniqueSubjects = [...new Map(subjectNames.map(name => [exactTradeIdentityName(name), name])).values()]
  if (uniqueSubjects.length === 1) return uniqueSubjects[0]
  const returnPattern = new RegExp(`\\bfor\\s+(?:(?:forwards?|defen[cs]em(?:a|e)n|goalies?|goaltenders?)\\s+)?([A-ZÀ-ÖØ-Þ][\\p{L}.'’:-]+\\s+${escaped})\\b`, 'gu')
  const returnNames = [...text.matchAll(returnPattern)].map(match => match[1].trim())
  const uniqueReturns = [...new Map(returnNames.map(name => [exactTradeIdentityName(name), name])).values()]
  if (uniqueReturns.length === 1) return uniqueReturns[0]
  const pattern = new RegExp(`\\b([A-ZÀ-ÖØ-Þ][\\p{L}.'’:-]+\\s+${escaped})\\b`, 'gu')
  const names = [...text.matchAll(pattern)].map(match => match[1].trim())
    .filter(name => exactTradeIdentityName(name).split(' ').at(-1) === wanted)
  const unique = [...new Map(names.map(name => [exactTradeIdentityName(name), name])).values()]
  return unique.length === 1 ? unique[0] : ''
}

async function enrichNhlTradeStories(stories) {
  const items = Array.isArray(stories) ? stories : []
  const candidatesForStory = story => {
    const participantNames = nhlTradeParticipants(story, null).filter(participant => !participant.id && participant.name).map(participant => participant.name)
    const packages = tradePackages(story, null)
    const surnameNames = [packages.moved, packages.received].flatMap(tradeAssetChunks).map(bareTradeAssetIdentity)
      .filter(name => /^\p{Lu}[\p{L}.'’:-]+$/u.test(name) && !NON_PLAYER_ASSET.test(name) && !NHL_TRADE_TEAM_WORDS.has(exactTradeIdentityName(name)))
      .map(name => officialTradeSlugNameForSurname(story, name) || name)
    return [...new Map([...participantNames, ...surnameNames].map(name => [exactTradeIdentityName(name), name])).entries()]
  }
  const candidates = [...new Map(items.flatMap(candidatesForStory)).entries()]
  const results = await settleWithConcurrency(candidates, 4, async ([key, name]) => {
    const rows = await fetchJson(`https://search.d3.nhle.com/api/v1/search/player?culture=en-us&limit=50&q=${encodeURIComponent(name)}`)
    return [key, uniqueOfficialNhlPlayerSearch(rows, name)]
  })
  const resolved = new Map(results.flatMap(result => result.status === 'fulfilled' && result.value?.[1] ? [result.value] : []))
  const detailCandidates = []
  const seenDetailCandidates = new Set()
  for (const story of items) {
    for (const [key, name] of candidatesForStory(story)) {
      const slugName = officialTradeSlugNameForSurname(story, name)
      if (!story?.selfUrl && !slugName) continue
      const sourceKey = story.selfUrl || story.slug || story._entityId || story.url
      const detailKey = `${key}|${sourceKey}`
      if (!key.includes(' ') && !resolved.has(key) && !seenDetailCandidates.has(detailKey)) {
        seenDetailCandidates.add(detailKey)
        detailCandidates.push([detailKey, { key, story, name, slugName }])
      }
    }
  }
  const detailResults = await settleWithConcurrency(detailCandidates, 3, async ([detailKey, candidate]) => {
    let fullName = candidate.slugName
    if (!fullName && candidate.story.selfUrl) {
      const detail = await fetchJson(candidate.story.selfUrl)
      fullName = officialTradeArticleNameForSurname(candidate.story, detail, candidate.name)
    }
    if (!fullName) return [detailKey, null]
    const rows = await fetchJson(`https://search.d3.nhle.com/api/v1/search/player?culture=en-us&limit=50&q=${encodeURIComponent(fullName)}`)
    return [detailKey, uniqueOfficialNhlPlayerSearch(rows, fullName)]
  })
  const detailResolved = new Map(detailResults.flatMap(result => result.status === 'fulfilled' && result.value?.[1] ? [result.value] : []))
  return items.map(story => ({
    ...story,
    resolvedTradeParticipants: candidatesForStory(story).flatMap(([key]) => {
      const match = resolved.get(key) || detailResolved.get(`${key}|${story.selfUrl || story.slug || story._entityId || story.url}`)
      return match ? [match] : []
    })
  }))
}

function nhlTradeParticipants(story, detail) {
  const packages = tradePackages(story, detail)
  const sourceTags = [...new Map([
    ...(story?.tags || []).flatMap(tag => {
      const id = String(tag?.extraData?.playerId || tag?.slug?.match(/^playerid-(\d+)$/)?.[1] || '')
      const name = tag?.title || ''
      return id && name ? [{ id, name }] : []
    }),
    ...(story?.resolvedTradeParticipants || [])
  ].flatMap(tag => {
    const id = String(tag?.id || '')
    const name = tag?.name || ''
    return id && name ? [[id, { id, name, position: tag.position || '', confidence: tag.confidence || 'Official NHL player tag' }]] : []
  })).values()]
  const tagged = []
  const bindPackage = (value, role) => {
    for (const chunk of tradeAssetChunks(value)) {
      const fullNames = tradeAssetPlayerNames(chunk)
      const exactIds = new Set(sourceTags.filter(tag => fullNames.some(name => exactTradeIdentityName(name) === exactTradeIdentityName(tag.name))).map(tag => tag.id))
      let match = exactIds.size === 1 ? sourceTags.find(tag => exactIds.has(tag.id)) : null
      if (!fullNames.length) {
        const identity = bareTradeAssetIdentity(chunk)
        if (/^[\p{L}.'’:-]+$/u.test(identity)) {
          const surname = foldedTradeSurname(identity)
          const surnameMatches = sourceTags.filter(tag => foldedTradeSurname(tradePlayerSurname(tag.name)) === surname)
          const surnameIds = new Set(surnameMatches.map(tag => tag.id))
          if (surnameIds.size === 1) match = surnameMatches[0]
        }
      }
      if (match && !tagged.some(participant => participant.id === match.id)) tagged.push({ kind: 'nhl', id: match.id, name: match.name, position: match.position || '', role, confidence: match.confidence || 'Official NHL player tag' })
    }
  }
  bindPackage(packages.moved, 'Listed in the sending package')
  bindPackage(packages.received, 'Listed in the return package')
  const taggedNames = new Set(tagged.map(participant => exactTradeIdentityName(participant.name)))
  const fallback = [
    ...tradeAssetPlayerNames(packages.moved).map(name => ({ kind: 'espn', id: null, name, role: 'Listed in the sending package', confidence: 'Exact NHL name resolution required' })),
    ...tradeAssetPlayerNames(packages.received).map(name => ({ kind: 'espn', id: null, name, role: 'Listed in the return package', confidence: 'Exact NHL name resolution required' }))
  ].filter(participant => !taggedNames.has(exactTradeIdentityName(participant.name)))
  return [...new Map([...tagged, ...fallback].map(participant => [participant.id || exactTradeIdentityName(participant.name), participant])).values()]
}

const TRADE_POSITION_PREFIX = /^(?:(?:INF\/OF|OF\/INF|G-F|F-G|F-C|C-F|restricted\s+free\s+agent|unrestricted\s+free\s+agent|free\s+agent|QB|RB|FB|WR|TE|OT|OG|OL|C|DE|DT|DL|LB|CB|DB|S|K|PK|P|LS|G|F|SP|RP|RHP|LHP|INF|UTL|THP|1B|2B|3B|SS|LF|CF|RF|OF|DH|GK|D|M|FW|LW|RW|forwards?|defen[cs]em(?:a|e)n|goalies|goalie|goaltenders?|right\s+wings?|left\s+wings?|centers?|prospects?)\s+)+/i
const NON_PLAYER_ASSET = /\b(?:draft|rounder|pick|selection|cash|consideration|future|rights?|slot|allocation|money|international|player to be named|ptbnl|exception|waiver|conditional|undisclosed|fee|salary|contract|retained|retention|prospects?)\b/i
const NHL_TRADE_TEAM_WORDS = new Set(TEAMS.flatMap(team => [team.abbr, ...team.name.split(/\s+/)]).map(exactTradeIdentityName).filter(Boolean))
const NHL_TRADE_TEAM_NAMES = new Set(TEAMS.map(team => canonicalTradeName(team.name)).filter(Boolean))

function isNhlTradeTeamName(value) {
  return NHL_TRADE_TEAM_NAMES.has(canonicalTradeName(value))
}

function taglessTradeSubjectNames(story) {
  const headline = String(story?.headline || story?.title || '').trim()
  const subject = headline.match(/^(.+?)\s+traded(?:\s|$)/i)?.[1]
  if (!subject) return []
  return tradeAssetChunks(subject).map(bareTradeAssetIdentity).filter(Boolean)
}

function isTaglessTradeSubject(value, subjectNames) {
  const raw = String(value || '').trim()
  const identity = exactTradeIdentityName(raw)
  if (!identity || !/^\p{Lu}[\p{L}.'’:-]*$/u.test(raw) || identity.includes(' ')) return false
  if (NON_PLAYER_ASSET.test(raw) || NHL_TRADE_TEAM_WORDS.has(identity)) return false
  return (subjectNames || []).some(name => exactTradeIdentityName(name) === identity)
}

function classifyTradeAsset(value) {
  const raw = String(value || '').trim()
  if (/^Return package not stated in summary$/i.test(raw)) return { type: 'unavailable', label: 'Return unavailable' }
  if (/\b(?:player to be named later|ptbnl)\b/i.test(raw)) return { type: 'ptbnl', label: 'Player to be named later' }
  if (/\b(?:rights?\s+(?:to|of|for)|(?:player|signing|negotiating)\s+rights?|rights)\b/i.test(raw)) return { type: 'rights', label: 'Player rights' }
  if (/\b(?:draft|round(?:er)?|picks?|selections?)\b/i.test(raw) || /\b20\d{2}\s+(?:conditional\s+)?(?:first|second|third|fourth|fifth|sixth|seventh|\d+(?:st|nd|rd|th))\b/i.test(raw)) return { type: /\bconditional\b/i.test(raw) ? 'conditional-pick' : 'pick', label: /\bconditional\b/i.test(raw) ? 'Conditional draft pick' : 'Draft pick' }
  if (/\b(?:cash|consideration)\b/i.test(raw) && !/\bfuture\b/i.test(raw)) return { type: 'cash', label: 'Cash / consideration' }
  if (/\bfuture considerations?\b/i.test(raw)) return { type: 'future', label: 'Future consideration' }
  if (/\b(?:retained|retention)\b/i.test(raw) && /\b(?:salary|contract|cap hit|percentage|percent)\b|%/i.test(raw)) return { type: 'retained', label: 'Retained salary' }
  if (/\b(?:allocation money|international slot|fee)\b|[$€£]\s*\d/i.test(raw)) return { type: 'money', label: 'Allocation / fee' }
  if (/^(?:(?:an?|the|one|two|three|four|five|several|multiple|\d+)\s+)?prospects?$/i.test(raw)) return { type: 'prospect', label: 'Prospect' }
  if (/\bloan\b/i.test(raw)) return { type: 'loan', label: 'Loan' }
  if (/\bundisclosed\b/i.test(raw)) return { type: 'undisclosed', label: 'Undisclosed terms' }
  return { type: 'unresolved', label: 'Unresolved asset' }
}

function tradeAssetPlayerNames(value) {
  const source = String(value || '').replace(/\([^)]*\)/g, ' ').replace(/\s+/g, ' ').trim()
  if (!source) return []
  const chunks = source.split(/\s*[,;]\s*|\s+and\s+/i)
  const names = []
  for (let chunk of chunks) {
    const classification = classifyTradeAsset(chunk)
    if (classification.type !== 'unresolved' && classification.type !== 'player-unavailable') continue
    if (/^(?:with|according\b|the\s+(?:article|report)|he\b|she\b)/i.test(chunk)) continue
    chunk = chunk
      .replace(/^(?:an?|the)\s+/i, '')
      .replace(/^(?:acquired|received|sent|traded)\s+/i, '')
      .replace(TRADE_POSITION_PREFIX, '')
      .trim()
    if (!chunk || /^\d/.test(chunk) || NON_PLAYER_ASSET.test(chunk) || isNhlTradeTeamName(chunk)) continue
    const match = chunk.match(/^(\p{Lu}[\p{L}.'’:-]*(?:\s+(?:(?:de|da|del|la|van|von)\s+)?\p{Lu}[\p{L}.'’:-]*){1,4})/u)
    if (!match) continue
    const name = match[1].replace(/\s+/g, ' ').trim()
    const remainder = chunk.slice(match[0].length).trim()
    if (/^(?:had|has|is|was|said|recorded|recording|scored)\b/i.test(remainder)) continue
    if (/\b(?:had|has|is|was|said|recorded|recording|scored|with)\b/i.test(name)) continue
    if (exactTradeIdentityName(name).split(' ').length >= 2 && !isNhlTradeTeamName(name)) names.push(name)
  }
  return [...new Set(names)]
}

function tradeDescriptionPlayerNames(value) {
  const source = String(value || '')
  const pattern = /\b(?:INF\/OF|OF\/INF|G-F|F-G|F-C|C-F|QB|RB|FB|WR|TE|OT|OG|OL|C|DE|DT|DL|LB|CB|DB|S|K|PK|P|LS|G|F|SP|RP|RHP|LHP|INF|UTL|THP|1B|2B|3B|SS|LF|CF|RF|OF|DH|GK|D|M|FW)\s+([A-ZÀ-ÖØ-Þ][\p{L}.'’:-]+(?:\s+[A-ZÀ-ÖØ-Þ][\p{L}.'’:-]+){1,4})(?=\s+(?:from|to|and|in|for|as|with|plus)\b|[,.;]|$)/gu
  return [...new Set([...source.matchAll(pattern)].map(match => match[1].trim()))]
}

function tradeDescriptionRole(description, name, item) {
  const escaped = name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  if (new RegExp(`\\b(?:sent|traded)\\s+(?:[A-Z]{1,4}\\s+)?${escaped}\\s+to\\b`, 'i').test(description)) return `${item.selected?.abbr || 'Selected team'} sends`
  if (new RegExp(`\\bfor\\s+(?:[A-Z]{1,4}\\s+)?${escaped}\\b`, 'i').test(description)) return `${item.selected?.abbr || 'Selected team'} receives`
  if (new RegExp(`\\b(?:acquired|obtained|received)\\b[\\s\\S]{0,100}?(?:[A-Z]{1,4}\\s+)?${escaped}\\b`, 'i').test(description)) return `${item.selected?.abbr || 'Selected team'} receives`
  return 'Source-linked trade participant'
}

function editorialTransferPlayerNames(item) {
  const text = `${item?.athlete || ''} ${item?.description || ''}`
  const explicit = text.match(/\b(?:acquires?|acquired|signs?|signed|transfers?|transferred|sells?|sold)\s+(?:[A-Z]{1,4}\s+)?([A-ZÀ-ÖØ-Þ][\p{L}.'’:-]+(?:\s+[A-ZÀ-ÖØ-Þ][\p{L}.'’:-]+){1,3})(?=\s+(?:from|to|on|for)\b|[,.]|$)/u)?.[1]
  return explicit ? [explicit] : []
}

function genericTradeParticipants(item, league) {
  if (Array.isArray(item?.participants)) return item.participants
  if (item?.kind === 'transfer' && item?.athleteId && item?.athlete && item?.athlete !== item?.description) {
    const structured = tradeAssetPlayerNames(item.athlete)
    const names = structured.length ? structured : editorialTransferPlayerNames(item)
    return names.map(name => ({ kind: 'espn', id: structured.length ? item.athleteId || null : null, name, role: item.from && item.to ? `${item.from.name} → ${item.to.name}` : 'Completed transfer', confidence: structured.length && item.athleteId ? 'Structured athlete ID' : 'Exact-name resolution required' }))
  }
  const packages = item?.packages || {}
  const incoming = tradeAssetPlayerNames(packages.selectedReceives)
  const outgoing = tradeAssetPlayerNames(packages.selectedSends)
  const editorial = !incoming.length && !outgoing.length ? editorialTransferPlayerNames(item) : []
  const known = new Set([...incoming, ...outgoing, ...editorial].map(exactTradeIdentityName))
  const sourceLinked = tradeDescriptionPlayerNames(item.description).filter(name => !known.has(exactTradeIdentityName(name)))
  const participants = [
    ...incoming.map(name => ({ kind: 'espn', id: null, name, role: `${item.selected?.abbr || 'Selected team'} receives`, confidence: 'Exact-name resolution required' })),
    ...outgoing.map(name => ({ kind: 'espn', id: null, name, role: `${item.selected?.abbr || 'Selected team'} sends`, confidence: 'Exact-name resolution required' })),
    ...editorial.map(name => ({ kind: 'espn', id: null, name, role: league.id === 'mls' ? 'Completed transfer' : 'Source-linked trade participant', confidence: 'Exact-name resolution required' })),
    ...sourceLinked.map(name => ({ kind: 'espn', id: null, name, role: tradeDescriptionRole(item.description, name, item), confidence: 'Exact-name resolution required' }))
  ]
  return [...new Map(participants.map(participant => [participant.id || participant.sourceId || exactTradeIdentityName(participant.name), participant])).values()]
}

function tradeAssetTokens(value, participants = [], identityUnavailableNames = []) {
  const raw = String(value || '').trim()
  if (!raw) return []
  const chunks = raw.split(/\s*[,;]\s*|\s+and\s+/i).map(chunk => chunk.trim()).filter(Boolean)
  return chunks.map((chunk, index) => {
    const identity = bareTradeAssetIdentity(chunk)
    const fullNames = tradeAssetPlayerNames(chunk)
    const exactMatches = participants.filter(item => fullNames.some(name => exactTradeIdentityName(item.name) === exactTradeIdentityName(name)))
    let participant = new Set(exactMatches.map(item => item.id || tradeParticipantKey(item))).size === 1 ? exactMatches[0] : null
    if (!participant && !fullNames.length && /^[\p{L}.'’:-]+$/u.test(identity)) {
      const surnameMatches = participants.filter(item => item.kind === 'nhl' && item.id && foldedTradeSurname(tradePlayerSurname(item.name)) === foldedTradeSurname(identity))
      if (new Set(surnameMatches.map(item => item.id)).size === 1) participant = surnameMatches[0]
    }
    if (participant) return { key: `player-${tradeParticipantKey(participant)}-${index}`, raw: chunk, type: 'player', label: 'Player', participant }
    const classification = classifyTradeAsset(chunk)
    if (classification.type === 'unresolved' && isTaglessTradeSubject(identity, identityUnavailableNames)) {
      return { key: `player-unavailable-${index}-${chunk}`, raw: chunk, type: 'player-unavailable', label: 'Player — identity unavailable' }
    }
    return { key: `${classification.type}-${index}-${chunk}`, raw: chunk, ...classification }
  })
}

function tradeAssetDisplayText(token) {
  const participantName = token?.type === 'player' ? String(token.participant?.name || '').trim() : ''
  return participantName || String(token?.raw || '').trim()
}

// TRANSACTION GRAPH DATA START
const TRANSACTION_GRAPH_SCHEMA_VERSION = 1
const TRANSACTION_GRAPH_STORAGE_KEY = 'transaction-graph-v1'
const TRANSACTION_GRAPH_NODE_LIMIT = 5000
const TRANSACTION_GRAPH_EDGE_LIMIT = 10000
const TRANSACTION_GRAPH_TRANSACTION_LIMIT = 1000

function emptyTransactionGraph() {
  return { schemaVersion: TRANSACTION_GRAPH_SCHEMA_VERSION, nodes: [], edges: [], transactions: [] }
}

function transactionGraphIdPart(value) {
  try { return encodeURIComponent(String(value || '')).replace(/%/g, '~') } catch { return '' }
}

function transactionGraphDigest(value) {
  const lanes = [2166136261, 2246822507, 3266489909, 668265263]
  const primes = [16777619, 3266489917, 668265263, 374761393]
  for (const character of String(value || '')) {
    const code = character.codePointAt(0)
    for (let index = 0; index < lanes.length; index += 1) lanes[index] = Math.imul(lanes[index] ^ (code + index * 0x9e37), primes[index])
  }
  return lanes.map(lane => (lane >>> 0).toString(16).padStart(8, '0')).join('')
}

function transactionGraphText(value) {
  if (typeof value === 'string') return value.trim()
  if (typeof value === 'number' && Number.isFinite(value)) return String(value)
  return ''
}

function transactionGraphTeam(leagueId, value) {
  if (!value || typeof value !== 'object') return null
  const candidates = [value.canonicalId, value.id, value.abbr, value.abbreviation]
  const canonical = candidates.map(candidate => transactionGraphText(candidate)).filter(Boolean).map(candidate => canonicalTeam(leagueId, candidate)).find(Boolean)
  if (canonical) {
    return {
      id: `team:${canonical.id}`,
      kind: 'team',
      leagueId,
      canonicalTeamId: canonical.id,
      name: canonical.name,
      abbr: canonical.abbr,
      provider: 'canonical'
    }
  }
  const providerId = transactionGraphText(value.id)
  if (!providerId) return null
  return {
    id: `team:${leagueId}:espn:${providerId}`,
    kind: 'team',
    leagueId,
    providerTeamId: providerId,
    name: transactionGraphText(value.name || value.displayName) || 'Source team',
    abbr: transactionGraphText(value.abbr || value.abbreviation),
    provider: 'espn'
  }
}

function transactionGraphPlayer(leagueId, participant) {
  const sourceId = transactionGraphText(participant?.id || participant?.sourceId)
  if (!sourceId) return null
  const provider = participant?.kind === 'nhl' ? 'nhl' : 'espn'
  return {
    id: `player:${leagueId}:${provider}:${sourceId}`,
    kind: 'player',
    leagueId,
    provider,
    providerPlayerId: sourceId,
    name: transactionGraphText(participant?.name) || 'Source player',
    confidence: transactionGraphText(participant?.confidence)
  }
}

function transactionGraphTransactionId(leagueId, item, teams) {
  const sourceId = transactionGraphText(item?.transactionId || item?._entityId || item?.slug)
  if (sourceId) {
    const encodedSourceId = transactionGraphIdPart(sourceId)
    return encodedSourceId ? `transaction:${leagueId}:source:${encodedSourceId}` : ''
  }
  const signature = [
    leagueId,
    transactionGraphText(item?.date || item?.contentDate).slice(0, 10),
    transactionGraphText(item?.description || item?.headline || item?.title).toLocaleLowerCase('en-US').replace(/\s+/g, ' '),
    ...teams.map(team => team.id).sort()
  ].join('|')
  return signature.replace(/\|/g, '') ? `transaction:${leagueId}:signature:${transactionGraphDigest(signature)}` : ''
}

function transactionGraphAssetChunks(value) {
  return transactionGraphText(value).split(/\s*[,;]\s*|\s+and\s+/i).map(chunk => chunk.trim()).filter(Boolean)
}

function transactionGraphParticipantForChunk(chunk, participants) {
  const identity = exactTradeIdentityName(chunk)
  const matches = participants.filter(participant => {
    const name = exactTradeIdentityName(participant?.name)
    return name && (identity === name || identity.endsWith(` ${name}`) || identity.includes(` ${name} `))
  })
  const ids = new Set(matches.map(participant => transactionGraphText(participant?.id || participant?.sourceId)).filter(Boolean))
  if (ids.size === 1) return matches.find(participant => ids.has(transactionGraphText(participant?.id || participant?.sourceId)))
  const names = new Set(matches.map(participant => exactTradeIdentityName(participant?.name)).filter(Boolean))
  if (ids.size === 0 && names.size === 1) return matches[0]
  const identityWords = identity.split(' ').filter(Boolean)
  if (identityWords.length !== 1) return null
  const surnameMatches = participants.filter(participant => {
    const sourceId = transactionGraphText(participant?.id || participant?.sourceId)
    const nameWords = exactTradeIdentityName(participant?.name).split(' ').filter(Boolean)
    if (/^(?:jr|sr|ii|iii|iv)$/.test(nameWords.at(-1) || '')) nameWords.pop()
    return participant?.kind === 'nhl' && sourceId && nameWords.at(-1) === identityWords[0]
  })
  const surnameIds = new Set(surnameMatches.map(participant => transactionGraphText(participant?.id || participant?.sourceId)))
  return surnameIds.size === 1 ? surnameMatches.find(participant => surnameIds.has(transactionGraphText(participant?.id || participant?.sourceId))) : null
}

function transactionGraphSupportedAsset(raw, classification, participant) {
  if (participant || classification?.type !== 'unresolved') return true
  const value = transactionGraphText(raw)
  if (!value || /\n/.test(value) || /^\d/.test(value)) return false
  if (/^(?:it|forwards?|defen[cs]emen|players?|assets?)$/i.test(value)) return false
  if (/\b(?:was|were|has|had|against)\b/i.test(value)) return false
  if (/\btrade[sd]?\b/i.test(value) && value.split(/\s+/).length > 2) return false
  if (/^the\s+.+\s+in\s+20\d{2}$/i.test(value)) return false
  return true
}

function transactionGraphEdge(kind, from, to, transactionId) {
  if (!kind || !from || !to || !transactionId) return null
  return { id: `edge:${transactionGraphDigest(`${kind}|${from}|${to}|${transactionId}`)}`, kind, from, to, transactionId }
}

function transactionGraphFromMovements(leagueId, items) {
  if (typeof leagueId !== 'string' || !Array.isArray(items)) return emptyTransactionGraph()
  const archiveParticipants = items.flatMap(item => Array.isArray(item?.participants) ? item.participants : [])
    .filter(participant => transactionGraphText(participant?.id || participant?.sourceId))
  const nodeMap = new Map()
  const edgeMap = new Map()
  const transactionMap = new Map()
  const addNode = node => { if (node?.id) nodeMap.set(node.id, node) }
  const addEdge = edge => { if (edge?.id) edgeMap.set(edge.id, edge) }

  for (const item of items) {
    if (!item || typeof item !== 'object') continue
    const teams = [item.selected, ...(item.counterparties || []), item.from, item.to].map(team => transactionGraphTeam(leagueId, team)).filter(Boolean)
    const uniqueTeams = [...new Map(teams.map(team => [team.id, team])).values()]
    const transactionId = transactionGraphTransactionId(leagueId, item, uniqueTeams)
    if (!transactionId) continue
    const date = transactionGraphText(item.date || item.contentDate)
    const description = transactionGraphText(item.description || item.headline || item.title)
    const transaction = {
      id: transactionId,
      kind: 'transaction',
      leagueId,
      sourceTransactionId: transactionGraphText(item.transactionId || item._entityId || item.slug),
      movementType: item.kind === 'transfer' ? 'transfer' : 'trade',
      date,
      description,
      source: transactionGraphText(item.source),
      sourceUrl: transactionGraphText(item.sourceUrl),
      confidence: transactionGraphText(item.confidence)
    }
    transactionMap.set(transactionId, transaction)
    addNode(transaction)
    uniqueTeams.forEach(addNode)

    const selected = transactionGraphTeam(leagueId, item.selected)
    const counterpart = transactionGraphTeam(leagueId, item.counterparties?.[0])
    const from = transactionGraphTeam(leagueId, item.from) || counterpart
    const to = transactionGraphTeam(leagueId, item.to) || selected
    const localParticipants = Array.isArray(item.participants) ? item.participants : []
    const participants = [...new Map([...localParticipants, ...archiveParticipants].map(participant => [transactionGraphText(participant?.id || participant?.sourceId) || `${participant?.kind || 'source'}:${exactTradeIdentityName(participant?.name)}`, participant])).values()]
    const packages = item.kind === 'transfer'
      ? [{ side: 'transfer', value: item.athlete || item.description, sender: from, receiver: to }]
      : [
          { side: 'selected-receives', value: item.packages?.selectedReceives, sender: counterpart, receiver: selected },
          { side: 'selected-sends', value: item.packages?.selectedSends, sender: selected, receiver: counterpart }
        ]
    const routeOccurrences = new Map()

    for (const pkg of packages) {
      for (const raw of transactionGraphAssetChunks(pkg.value)) {
        const participant = transactionGraphParticipantForChunk(raw, participants)
        const player = transactionGraphPlayer(leagueId, participant)
        const classification = player ? { type: 'player', label: 'Player' } : participant ? { type: 'player-unresolved', label: 'Player — identity unresolved' } : classifyTradeAsset(raw)
        if (!transactionGraphSupportedAsset(raw, classification, participant)) continue
        const routeIdentity = `${pkg.sender?.id || 'sender-unresolved'}|${pkg.receiver?.id || 'receiver-unresolved'}|${exactTradeIdentityName(raw)}`
        const occurrence = routeOccurrences.get(routeIdentity) || 0
        routeOccurrences.set(routeIdentity, occurrence + 1)
        const asset = {
          id: `asset:${transactionId}:route:${transactionGraphDigest(routeIdentity)}:${occurrence}`,
          kind: 'asset',
          leagueId,
          transactionId,
          assetType: classification.type,
          label: classification.label,
          raw,
          playerId: player?.id || null,
          confidence: transactionGraphText(participant?.confidence || item.confidence)
        }
        addNode(asset)
        if (player) addNode(player)
        addEdge(transactionGraphEdge('contains', transactionId, asset.id, transactionId))
        if (player) addEdge(transactionGraphEdge('represents', asset.id, player.id, transactionId))
        if (pkg.sender) addEdge(transactionGraphEdge('sent', pkg.sender.id, asset.id, transactionId))
        if (pkg.receiver) addEdge(transactionGraphEdge('received', asset.id, pkg.receiver.id, transactionId))
      }
    }
  }

  return pruneTransactionGraph({
    schemaVersion: TRANSACTION_GRAPH_SCHEMA_VERSION,
    nodes: [...nodeMap.values()].sort((a, b) => a.id.localeCompare(b.id)),
    edges: [...edgeMap.values()].sort((a, b) => a.id.localeCompare(b.id)),
    transactions: [...transactionMap.values()].sort((a, b) => Date.parse(b.date || 0) - Date.parse(a.date || 0) || a.id.localeCompare(b.id))
  })
}

function pruneTransactionGraph(value) {
  const graph = value && typeof value === 'object' ? value : emptyTransactionGraph()
  const candidateTransactions = (Array.isArray(graph.transactions) ? graph.transactions : []).filter(item => item?.id).sort((a, b) => Date.parse(b.date || 0) - Date.parse(a.date || 0) || a.id.localeCompare(b.id)).slice(0, TRANSACTION_GRAPH_TRANSACTION_LIMIT)
  const candidateIds = new Set(candidateTransactions.map(transaction => transaction.id))
  const nodeMap = new Map((Array.isArray(graph.nodes) ? graph.nodes : []).filter(node => node?.id).map(node => [node.id, node]))
  const edgesByTransaction = new Map()
  for (const edge of Array.isArray(graph.edges) ? graph.edges : []) {
    if (!edge?.id || !edge.from || !edge.to || !candidateIds.has(edge.transactionId) || !nodeMap.has(edge.from) || !nodeMap.has(edge.to)) continue
    const group = edgesByTransaction.get(edge.transactionId) || []
    group.push(edge)
    edgesByTransaction.set(edge.transactionId, group)
  }

  const retainedNodes = new Map()
  const retainedEdges = []
  const transactions = []
  for (const transaction of candidateTransactions) {
    const transactionNode = nodeMap.get(transaction.id)
    if (!transactionNode) continue
    const componentEdges = edgesByTransaction.get(transaction.id) || []
    const componentNodeIds = new Set([transaction.id])
    componentEdges.forEach(edge => { componentNodeIds.add(edge.from); componentNodeIds.add(edge.to) })
    const newNodeIds = [...componentNodeIds].filter(id => !retainedNodes.has(id))
    if (retainedNodes.size + newNodeIds.length > TRANSACTION_GRAPH_NODE_LIMIT || retainedEdges.length + componentEdges.length > TRANSACTION_GRAPH_EDGE_LIMIT) continue
    newNodeIds.forEach(id => retainedNodes.set(id, nodeMap.get(id)))
    retainedEdges.push(...componentEdges)
    transactions.push(transaction)
  }

  return {
    schemaVersion: TRANSACTION_GRAPH_SCHEMA_VERSION,
    nodes: [...retainedNodes.values()].sort((a, b) => a.id.localeCompare(b.id)),
    edges: retainedEdges.sort((a, b) => a.id.localeCompare(b.id)),
    transactions
  }
}

function normalizeStoredTransactionGraph(value) {
  let parsed = value
  if (typeof parsed === 'string') {
    try { parsed = JSON.parse(parsed) } catch { return emptyTransactionGraph() }
  }
  if (!parsed || parsed.schemaVersion !== TRANSACTION_GRAPH_SCHEMA_VERSION || !Array.isArray(parsed.nodes) || !Array.isArray(parsed.edges) || !Array.isArray(parsed.transactions)) return emptyTransactionGraph()
  if (parsed.nodes.length > TRANSACTION_GRAPH_NODE_LIMIT || parsed.edges.length > TRANSACTION_GRAPH_EDGE_LIMIT || parsed.transactions.length > TRANSACTION_GRAPH_TRANSACTION_LIMIT) return emptyTransactionGraph()
  const allowedLeagues = new Set(['nhl', 'nfl', 'nba', 'mlb', 'mls'])
  const allowedNodeKinds = new Set(['transaction', 'team', 'player', 'asset'])
  const allowedEdgeKinds = new Set(['contains', 'represents', 'sent', 'received'])
  const nodeFields = new Set(['id', 'kind', 'leagueId', 'sourceTransactionId', 'movementType', 'date', 'description', 'source', 'sourceUrl', 'confidence', 'name', 'abbr', 'provider', 'providerPlayerId', 'providerTeamId', 'canonicalTeamId', 'assetType', 'label', 'raw', 'playerId', 'transactionId'])
  const transactionFields = new Set(['id', 'kind', 'leagueId', 'sourceTransactionId', 'movementType', 'date', 'description', 'source', 'sourceUrl', 'confidence'])
  const edgeFields = new Set(['id', 'kind', 'fr' + 'om', 'to', 'transactionId'])
  const validRecord = (record, fields) => record && typeof record === 'object' && !Array.isArray(record) && Object.keys(record).every(key => fields.has(key) && (record[key] == null || typeof record[key] === 'string'))
  if (!parsed.nodes.every(node => validRecord(node, nodeFields) && node.id && node.id.length <= 4096 && allowedNodeKinds.has(node.kind) && allowedLeagues.has(node.leagueId))) return emptyTransactionGraph()
  if (!parsed.transactions.every(transaction => validRecord(transaction, transactionFields) && transaction.id && transaction.id.length <= 4096 && transaction.kind === 'transaction' && allowedLeagues.has(transaction.leagueId))) return emptyTransactionGraph()
  if (!parsed.edges.every(edge => validRecord(edge, edgeFields) && edge.id && edge.from && edge.to && edge.transactionId && allowedEdgeKinds.has(edge.kind))) return emptyTransactionGraph()
  const unique = values => new Set(values).size === values.length
  if (!unique(parsed.nodes.map(node => node.id)) || !unique(parsed.edges.map(edge => edge.id)) || !unique(parsed.transactions.map(transaction => transaction.id))) return emptyTransactionGraph()
  const nodesById = new Map(parsed.nodes.map(node => [node.id, node]))
  const transactionsById = new Map(parsed.transactions.map(transaction => [transaction.id, transaction]))
  if (!parsed.transactions.every(transaction => nodesById.get(transaction.id)?.kind === 'transaction' && nodesById.get(transaction.id)?.leagueId === transaction.leagueId)) return emptyTransactionGraph()
  if (!parsed.nodes.every(node => node.kind !== 'asset' || transactionsById.get(node.transactionId)?.leagueId === node.leagueId)) return emptyTransactionGraph()
  if (!parsed.edges.every(edge => nodesById.has(edge.from) && nodesById.has(edge.to) && transactionsById.has(edge.transactionId))) return emptyTransactionGraph()
  return pruneTransactionGraph(parsed)
}

function mergeTransactionGraphs(current, incoming) {
  const left = normalizeStoredTransactionGraph(current)
  const right = normalizeStoredTransactionGraph(incoming)
  const replacedTransactionIds = new Set(right.transactions.map(transaction => transaction.id))
  const retainedLeftNodes = left.nodes.filter(node => !replacedTransactionIds.has(node.id) && !(node.kind === 'asset' && replacedTransactionIds.has(node.transactionId)))
  const retainedLeftEdges = left.edges.filter(edge => !replacedTransactionIds.has(edge.transactionId))
  const retainedLeftTransactions = left.transactions.filter(transaction => !replacedTransactionIds.has(transaction.id))
  const mergeById = (a, b) => [...new Map([...a, ...b].filter(item => item?.id).map(item => [item.id, item])).values()]
  return pruneTransactionGraph({
    schemaVersion: TRANSACTION_GRAPH_SCHEMA_VERSION,
    nodes: mergeById(retainedLeftNodes, right.nodes),
    edges: mergeById(retainedLeftEdges, right.edges),
    transactions: mergeById(retainedLeftTransactions, right.transactions)
  })
}
// TRANSACTION GRAPH DATA END

const $transactionGraph = atom(emptyTransactionGraph())

function recordTransactionGraph(leagueId, items) {
  const incoming = transactionGraphFromMovements(leagueId, items)
  if (!incoming.transactions.length) return
  const current = normalizeStoredTransactionGraph($transactionGraph.get())
  const next = mergeTransactionGraphs(current, incoming)
  if (JSON.stringify(next) === JSON.stringify(current)) return
  $transactionGraph.set(next)
  pluginStorage?.set(TRANSACTION_GRAPH_STORAGE_KEY, next)
}

function normalizeNhlGraphMovements(abbr, stories) {
  const selected = canonicalTeam('nhl', abbr)
  if (!selected || !Array.isArray(stories)) return []
  return stories.map(story => {
    const teams = resolveTradeTeams(story)
    const packages = tradePackages(story, null)
    const counterpartCode = [teams.from, teams.to].find(code => code && code !== abbr)
    const counterpart = counterpartCode ? canonicalTeam('nhl', counterpartCode) : null
    const selectedReceives = teams.to === abbr ? packages.moved : teams.from === abbr ? packages.received : packages.moved
    const selectedSends = teams.to === abbr ? packages.received : teams.from === abbr ? packages.moved : packages.received
    return {
      id: story._entityId || story.slug,
      transactionId: story._entityId || story.slug,
      date: story.contentDate,
      kind: 'trade',
      description: story.headline || story.title || story.summary,
      selected,
      counterparties: counterpart ? [counterpart] : [],
      packages: { selectedReceives, selectedSends },
      participants: nhlTradeParticipants(story, null),
      source: storySource(story),
      sourceUrl: storyUrl(story),
      confidence: 'Official NHL digital coverage; source-tag identities only'
    }
  })
}

// TRANSACTION GRAPH UI HELPERS START
function transactionGraphView(value, leagueId, teamNodeId = '') {
  const graph = normalizeStoredTransactionGraph(value)
  const canonicalTeamId = teamNodeId.startsWith('team:') ? teamNodeId.slice('team:'.length) : ''
  const teamAbbr = canonicalTeamId.startsWith(`${leagueId}:`) ? canonicalTeamId.slice(leagueId.length + 1) : ''
  const equivalentTeamNodeIds = new Set(graph.nodes
    .filter(node => node.kind === 'team' && node.leagueId === leagueId)
    .filter(node => node.id === teamNodeId || node.canonicalTeamId === canonicalTeamId || (teamAbbr && node.abbr === teamAbbr))
    .map(node => node.id))
  if (teamNodeId) equivalentTeamNodeIds.add(teamNodeId)
  const transactions = graph.transactions
    .filter(transaction => transaction.leagueId === leagueId)
    .filter(transaction => !teamNodeId || graph.edges.some(edge => edge.transactionId === transaction.id && (equivalentTeamNodeIds.has(edge.from) || equivalentTeamNodeIds.has(edge.to))))
    .sort((a, b) => Date.parse(b.date || 0) - Date.parse(a.date || 0) || a.id.localeCompare(b.id))
  const transactionIds = new Set(transactions.map(transaction => transaction.id))
  const edges = graph.edges.filter(edge => transactionIds.has(edge.transactionId))
  const nodeIds = new Set(transactions.map(transaction => transaction.id))
  edges.forEach(edge => { nodeIds.add(edge.from); nodeIds.add(edge.to) })
  const nodes = graph.nodes.filter(node => nodeIds.has(node.id) && (!node.leagueId || node.leagueId === leagueId))
  return { schemaVersion: graph.schemaVersion, nodes, edges, transactions }
}

function transactionGraphAnalytics(value) {
  const graph = normalizeStoredTransactionGraph(value)
  const transactions = transactionGraphTimeline(graph)
  const assets = graph.nodes.filter(node => node.kind === 'asset')
  return {
    transactions: transactions.length,
    teams: graph.nodes.filter(node => node.kind === 'team').length,
    players: graph.nodes.filter(node => node.kind === 'player').length,
    assets: assets.length,
    picks: assets.filter(asset => ['pick', 'conditional-pick'].includes(asset.assetType)).length,
    unresolvedPlayers: assets.filter(asset => asset.assetType === 'player-unresolved').length,
    unclassified: assets.filter(asset => asset.assetType === 'unresolved').length,
    unavailable: assets.filter(asset => asset.assetType === 'unavailable').length,
    unresolved: assets.filter(asset => ['unresolved', 'player-unresolved', 'unavailable'].includes(asset.assetType)).length,
    newestDate: transactions[0]?.date || '',
    oldestDate: transactions.at(-1)?.date || ''
  }
}

function transactionGraphTimeline(value) {
  return [...normalizeStoredTransactionGraph(value).transactions].sort((a, b) => Date.parse(b.date || 0) - Date.parse(a.date || 0) || a.id.localeCompare(b.id))
}

function transactionGraphPickDetails(value) {
  const raw = String(value || '')
  const year = Number(raw.match(/\b(20\d{2})\b/)?.[1] || 0) || null
  const roundWord = raw.match(/\b(first|second|third|fourth|fifth|sixth|seventh|\d+(?:st|nd|rd|th)?)\s*[- ]round/i)?.[1]?.toLowerCase()
  const words = { first: 1, second: 2, third: 3, fourth: 4, fifth: 5, sixth: 6, seventh: 7 }
  const round = words[roundWord] || Number(roundWord?.match(/^\d+/)?.[0] || 0) || null
  const overall = Number(raw.match(/\b(?:no\.?\s*)?(\d+)(?:st|nd|rd|th)?\s+overall\b/i)?.[1] || 0) || null
  return { year, round, overall, conditional: /\bconditional\b/i.test(raw), lineageKey: year && overall ? `${year}:overall:${overall}` : null }
}

function transactionGraphPickLineage(value) {
  const graph = normalizeStoredTransactionGraph(value)
  const transactionsById = new Map(graph.transactions.map(transaction => [transaction.id, transaction]))
  const groups = new Map()
  for (const asset of graph.nodes.filter(node => node.kind === 'asset' && ['pick', 'conditional-pick'].includes(node.assetType))) {
    const details = transactionGraphPickDetails(asset.raw)
    const groupId = details.lineageKey ? `stable:${asset.leagueId}:${details.lineageKey}` : `local:${asset.id}`
    const group = groups.get(groupId) || { id: groupId, leagueId: asset.leagueId, lineageKey: details.lineageKey, stable: Boolean(details.lineageKey), details, assets: [], transactions: [] }
    group.assets.push(asset)
    const transaction = transactionsById.get(asset.transactionId)
    if (transaction && !group.transactions.some(item => item.id === transaction.id)) group.transactions.push(transaction)
    groups.set(groupId, group)
  }
  return [...groups.values()].map(group => ({
    ...group,
    assets: group.assets.sort((a, b) => a.id.localeCompare(b.id)),
    transactions: group.transactions.sort((a, b) => Date.parse(b.date || 0) - Date.parse(a.date || 0) || a.id.localeCompare(b.id))
  })).sort((a, b) => Date.parse(b.transactions[0]?.date || 0) - Date.parse(a.transactions[0]?.date || 0) || a.id.localeCompare(b.id))
}

function transactionGraphAssetOutcome(asset, currentYear = new Date().getFullYear()) {
  if (!asset || asset.kind !== 'asset' || !['pick', 'conditional-pick'].includes(asset.assetType)) return null
  const pick = transactionGraphPickDetails(asset.raw)
  if (!pick.year) return { state: 'unresolved', label: 'Outcome unresolved', detail: 'The source does not state a draft year.' }
  if (pick.year >= currentYear) return { state: 'pending', label: pick.conditional ? 'Conditional / pending' : 'Pending draft', detail: 'The selection has not yet reached a source-resolvable outcome.' }
  if (pick.overall) return { state: 'resolvable', label: `No. ${pick.overall} overall`, detail: 'The exact overall slot can be checked against supported official draft records.' }
  return { state: 'unresolved', label: 'Outcome unresolved', detail: 'The draft is complete, but the source does not identify an exact overall selection.' }
}
// TRANSACTION GRAPH UI HELPERS END

function safePublicGraphSourceUrl(value) {
  if (typeof value !== 'string' || !value || value !== value.trim()) return ''
  try {
    const url = new URL(value)
    const hostName = url.hostname.toLowerCase()
    const approved = new Set(['espn.com', 'www.espn.com', 'nhl.com', 'www.nhl.com', 'mlb.com', 'www.mlb.com', 'statsapi.mlb.com'])
    return url.protocol === 'https:' && approved.has(hostName) && !url.username && !url.password && (!url.port || url.port === '443') ? url.href : ''
  } catch {
    return ''
  }
}

function GraphMetric({ label, value }) {
  return jsxs('span', { className: 'transaction-graph-metric', children: [jsx('strong', { children: value }), jsx('small', { children: label })] })
}

function GraphPickOutcome({ lineage }) {
  const asset = lineage.assets[0]
  const outcome = transactionGraphAssetOutcome(asset)
  const pick = transactionGraphPickDetails(asset.raw)
  const query = useQuery({
    queryKey: [ID, 'graph-draft-outcome', asset.leagueId, pick.year, pick.overall],
    queryFn: () => fetchDraftOutcome(pick.year, pick.overall),
    enabled: asset.leagueId === 'nhl' && outcome?.state === 'resolvable',
    staleTime: 7 * 24 * 60 * 60 * 1000,
    retry: 0
  })
  const resolvedName = query.data?.name
  return jsxs('article', { className: 'transaction-graph-pick', children: [
    jsxs('span', { children: [jsx(Badge, { variant: outcome?.state === 'pending' ? 'secondary' : 'outline', children: outcome?.label }), jsx('strong', { children: asset.raw }), lineage.assets.length > 1 ? jsx(Badge, { variant: 'secondary', children: `${lineage.assets.length} linked records` }) : null] }),
    jsx('p', { 'aria-live': 'polite', role: 'status', children: query.isError ? 'Official NHL outcome temporarily unavailable.' : resolvedName ? `Official NHL outcome: ${resolvedName}` : query.isFetching ? 'Checking the official NHL draft record…' : outcome?.detail }),
    query.isError ? jsx(Button, { onClick: () => query.refetch(), size: 'sm', variant: 'outline', children: 'Retry draft outcome' }) : null,
    jsx('small', { children: pick.lineageKey ? `Stable lineage key: ${pick.lineageKey}` : 'Transaction-local pick: no exact overall identity was supplied, so SportTracker will not merge it with another pick.' }),
    lineage.transactions.length ? jsx('ol', { 'aria-label': 'Transactions in this pick lineage', children: lineage.transactions.slice(0, 5).map(transaction => jsx('li', { children: `${formatDate(transaction.date)} · ${transaction.description || 'Completed transaction'}` }, transaction.id)) }) : null
  ] })
}

function GraphRelationship({ asset, edges, nodesById, onPlayer }) {
  const senderEdge = edges.find(edge => edge.kind === 'sent' && edge.to === asset.id)
  const receiverEdge = edges.find(edge => edge.kind === 'received' && edge.from === asset.id)
  const sender = nodesById.get(senderEdge?.from)
  const receiver = nodesById.get(receiverEdge?.to)
  const player = nodesById.get(asset.playerId)
  const assetBody = player
    ? jsxs('button', { 'data-graph-asset-id': asset.id, className: 'transaction-graph-asset is-player', onClick: () => onPlayer(player, asset.id), type: 'button', children: [jsx('small', { children: asset.label }), jsx('strong', { children: player.name }), jsx('span', { children: 'Open internal profile' })] })
    : jsxs('span', { className: cn('transaction-graph-asset', `is-${asset.assetType}`), children: [jsx('small', { children: asset.label }), jsx('strong', { children: asset.raw }), asset.assetType === 'player-unresolved' ? jsx('span', { children: 'Stable identity unresolved' }) : null] })
  return jsxs('article', { className: 'transaction-graph-route', role: 'listitem', children: [
    jsxs('span', { className: 'transaction-graph-team-node', children: [jsx('small', { children: 'SENT BY' }), jsx('strong', { children: sender?.name || 'Source team unresolved' })] }),
    jsx('span', { 'aria-hidden': true, className: 'transaction-graph-arrow', children: '→' }),
    assetBody,
    jsx('span', { 'aria-hidden': true, className: 'transaction-graph-arrow', children: '→' }),
    jsxs('span', { className: 'transaction-graph-team-node', children: [jsx('small', { children: 'RECEIVED BY' }), jsx('strong', { children: receiver?.name || 'Destination team unresolved' })] })
  ] })
}

const GRAPH_TIMELINE_PAGE_SIZE = 100
const GRAPH_PICK_PAGE_SIZE = 40

function TransactionGraphDialog({ leagueId, open, onOpenChange, teamId }) {
  const graph = useValue($transactionGraph)
  const canonical = canonicalTeam(leagueId, teamId)
  const teamNodeId = canonical ? `team:${canonical.id}` : ''
  const [scope, setScope] = useState('team')
  const [visibleTimelineCount, setVisibleTimelineCount] = useState(GRAPH_TIMELINE_PAGE_SIZE)
  const [visiblePickCount, setVisiblePickCount] = useState(GRAPH_PICK_PAGE_SIZE)
  useEffect(() => {
    setVisibleTimelineCount(GRAPH_TIMELINE_PAGE_SIZE)
    setVisiblePickCount(GRAPH_PICK_PAGE_SIZE)
  }, [leagueId, scope, teamNodeId])
  const scoped = useMemo(() => transactionGraphView(graph, leagueId, scope === 'team' ? teamNodeId : ''), [graph, leagueId, scope, teamNodeId])
  const timeline = transactionGraphTimeline(scoped)
  const analytics = transactionGraphAnalytics(scoped)
  const [selectedId, setSelectedId] = useState('')
  const selectedTransaction = timeline.find(transaction => transaction.id === selectedId) || timeline[0]
  const selectedEdges = selectedTransaction ? scoped.edges.filter(edge => edge.transactionId === selectedTransaction.id) : []
  const nodesById = new Map(scoped.nodes.map(node => [node.id, node]))
  const selectedAssets = selectedEdges.filter(edge => edge.kind === 'contains' && edge.from === selectedTransaction?.id).map(edge => nodesById.get(edge.to)).filter(Boolean)
  const pickLineages = transactionGraphPickLineage(scoped)
  const [selectedPlayer, setSelectedPlayer] = useState(null)
  const [returnAssetId, setReturnAssetId] = useState('')
  const league = leagueId === 'nhl' ? NHL_ESPN_LEAGUE : GENERIC_LEAGUES[leagueId]
  const openPlayer = (player, assetId) => { setReturnAssetId(assetId); setSelectedPlayer({ kind: player.provider === 'nhl' ? 'nhl' : 'espn', id: player.providerPlayerId, league, player: { id: player.providerPlayerId, displayName: player.name } }) }
  const closePlayer = () => {
    setSelectedPlayer(null)
    window.requestAnimationFrame(() => {
      const target = [...document.querySelectorAll('[data-graph-asset-id]')].find(node => node.getAttribute('data-graph-asset-id') === returnAssetId)
      if (target instanceof HTMLElement) target.focus()
    })
  }
  const sourceUrl = selectedTransaction ? safePublicGraphSourceUrl(selectedTransaction.sourceUrl) : ''
  return jsx(Dialog, { open, onOpenChange, children: jsx(DialogContent, { className: selectedPlayer ? 'player-profile-dialog max-w-6xl p-0' : 'transaction-graph-dialog max-w-7xl p-0', children: selectedPlayer ? jsx(PlayerProfileContent, { selection: selectedPlayer, onClose: closePlayer, closeLabel: 'Back to transaction graph' }) : jsxs('div', { className: 'transaction-graph-shell', children: [
      jsx(DialogHeader, { className: 'transaction-graph-header', children: jsxs('div', { children: [jsx(DialogTitle, { children: 'Transaction graph' }), jsx(DialogDescription, { children: `A durable, source-backed relationship map. Unverified players lack one safe stable identity; unclassified assets preserve concise source wording that cannot be typed without guessing; unavailable returns were not stated by the publisher.${leagueId === 'nhl' ? ' Affiliate AHL roster movements remain in their separate ledger.' : ''}` })] }) }),
      jsxs('div', { className: 'transaction-graph-toolbar', children: [
        jsxs('div', { 'aria-label': 'Graph scope', className: 'transaction-graph-scope', role: 'group', children: [jsx('button', { 'aria-pressed': scope === 'team', className: cn(scope === 'team' && 'is-active'), disabled: !teamNodeId, onClick: () => setScope('team'), type: 'button', children: 'TEAM SCOPE' }), jsx('button', { 'aria-pressed': scope === 'league', className: cn(scope === 'league' && 'is-active'), onClick: () => setScope('league'), type: 'button', children: 'LEAGUE SCOPE' })] }),
        jsxs('div', { className: 'transaction-graph-metrics', children: [jsx(GraphMetric, { label: 'Transactions', value: analytics.transactions }), jsx(GraphMetric, { label: 'Teams', value: analytics.teams }), jsx(GraphMetric, { label: 'Assets', value: analytics.assets }), jsx(GraphMetric, { label: 'Players', value: analytics.players }), jsx(GraphMetric, { label: 'Picks', value: analytics.picks }), jsx(GraphMetric, { label: 'Unverified players', value: analytics.unresolvedPlayers }), jsx(GraphMetric, { label: 'Unclassified', value: analytics.unclassified }), jsx(GraphMetric, { label: 'Return unavailable', value: analytics.unavailable })] })
      ] }),
      !timeline.length ? jsx('div', { className: 'transaction-graph-empty', children: jsx(EmptyMessage, { icon: GitFork, title: 'No graph records in this scope yet', detail: 'Open a completed Trades or Transfers view while online. Successful source records are normalized and retained locally for this graph.' }) }) : jsxs('div', { className: 'transaction-graph-body', children: [
        jsxs('aside', { className: 'transaction-graph-timeline', children: [jsx('h3', { children: 'Transaction timeline' }), jsx('ol', { role: 'list', children: timeline.slice(0, visibleTimelineCount).map(transaction => jsx('li', { role: 'listitem', children: jsxs('button', { 'aria-label': `Inspect graph transaction: ${transaction.description || 'Transaction'}`, 'aria-pressed': transaction.id === selectedTransaction?.id, className: cn(transaction.id === selectedTransaction?.id && 'is-active'), onClick: () => setSelectedId(transaction.id), type: 'button', children: [jsx('small', { children: formatDate(transaction.date, { year: 'numeric', month: 'short', day: 'numeric' }) }), jsx('strong', { children: transaction.description || 'Completed transaction' }), jsx('span', { children: String(transaction.movementType || 'transaction').toUpperCase() })] }) }, transaction.id)) }), visibleTimelineCount < timeline.length ? jsx(Button, { onClick: () => setVisibleTimelineCount(count => count + GRAPH_TIMELINE_PAGE_SIZE), size: 'sm', variant: 'outline', children: `Load ${Math.min(GRAPH_TIMELINE_PAGE_SIZE, timeline.length - visibleTimelineCount)} more transactions` }) : null] }),
        jsxs('div', { className: 'transaction-graph-detail', children: [
          jsxs('section', { className: 'transaction-graph-title', children: [jsx('small', { children: `${league?.label || leagueId.toUpperCase()} · ${selectedTransaction?.movementType || 'transaction'}` }), jsx('h3', { children: selectedTransaction?.description }), jsx('p', { children: selectedTransaction?.date ? formatDate(selectedTransaction.date, { year: 'numeric', month: 'long', day: 'numeric' }) : 'Date unavailable' })] }),
          jsxs('section', { children: [jsx('h4', { children: 'Relationship map' }), selectedAssets.length ? jsx('div', { className: 'transaction-graph-routes', role: 'list', children: selectedAssets.map(asset => jsx(GraphRelationship, { asset, edges: selectedEdges, nodesById, onPlayer: openPlayer }, asset.id)) }) : jsx('p', { className: 'nhl-muted', children: 'No source-supported assets were parsed for this transaction.' })] }),
          pickLineages.length ? jsxs('section', { children: [jsx('h4', { children: 'Scope-wide draft-pick lineage and outcomes' }), jsx('div', { className: 'transaction-graph-picks', children: pickLineages.slice(0, visiblePickCount).map(lineage => jsx(GraphPickOutcome, { lineage }, lineage.id)) }), visiblePickCount < pickLineages.length ? jsx(Button, { onClick: () => setVisiblePickCount(count => count + GRAPH_PICK_PAGE_SIZE), size: 'sm', variant: 'outline', children: `Load ${Math.min(GRAPH_PICK_PAGE_SIZE, pickLineages.length - visiblePickCount)} more pick outcomes` }) : null] }) : null,
          jsxs('section', { className: 'transaction-graph-evidence', children: [jsx('h4', { children: 'Source evidence' }), jsx('p', { children: selectedTransaction?.source || 'Source label unavailable' }), jsx('small', { children: selectedTransaction?.confidence || 'Source-backed record; unavailable detail remains unresolved.' }), sourceUrl ? jsx(Button, { onClick: () => openExternal(sourceUrl), size: 'sm', variant: 'outline', children: 'Open publisher source ↗' }) : null] })
        ] })
      ] }),
      jsx(DialogFooter, { className: 'transaction-graph-footer', children: jsxs('div', { children: [jsx('small', { children: analytics.oldestDate && analytics.newestDate ? `Stored coverage: ${formatDate(analytics.oldestDate)} – ${formatDate(analytics.newestDate)} · capped at 1,000 transactions.` : 'Graph storage is local, bounded, and populated only from successful source queries.' }), jsx(Button, { onClick: () => onOpenChange(false), children: 'Back to trades' })] }) })
    ] }) }) })
}

function TradeAssetButtons({ value, direction, identityUnavailableNames, participants, onPlayer, onInspect }) {
  const tokens = tradeAssetTokens(value, participants, identityUnavailableNames)
  return jsx('span', { className: 'trade-asset-buttons', children: tokens.map(token => jsxs('button', {
    'aria-label': token.type === 'player' ? `Open player intelligence for ${token.participant.name}` : `Inspect ${token.label}: ${token.raw}`,
    className: cn('trade-entity-button', `is-${token.type}`),
    onClick: () => token.type === 'player' ? onPlayer?.(token.participant) : onInspect?.({ kind: 'asset', label: token.raw, raw: token.raw, type: token.label, direction, note: token.type === 'unresolved' ? 'The source wording does not safely identify a player, pick, fee, or other known asset type. SportTracker keeps it unresolved rather than guessing.' : 'This classification is derived only from the exact source wording shown above.' }),
    type: 'button',
    children: [jsx('small', { children: token.label }), jsx('strong', { children: tradeAssetDisplayText(token) })]
  }, token.key)) })
}

function espnSearchMatchesLeague(item, league) {
  if (!item || item.type !== 'player') return false
  if (item.sport && item.sport !== league.sport) return false
  if (item.league === league.league || (league.id === 'mls' && item.league === 'usa.1')) return true
  return (item.leagueRelationships || []).some(relationship => {
    const core = relationship.core || {}
    return core.slug === league.league || core.abbreviation?.toLowerCase() === league.label.toLowerCase()
  })
}

function espnSearchStableItemId(item) {
  const value = item?.id
  if (typeof value === 'number') return Number.isFinite(value) ? String(value) : ''
  if (typeof value !== 'string') return ''
  return value.trim()
}

async function resolveEspnTradeSelection(participant, league) {
  if (participant.identityUnavailable || participant.assetType === 'rights') return { unresolved: true, reason: 'Stable identity unavailable from source evidence' }
  if (participant.id) return { kind: 'espn', id: String(participant.id), league, player: { id: String(participant.id), displayName: participant.name } }
  const query = encodeURIComponent(participant.name)
  const data = await fetchEspn(`https://site.web.api.espn.com/apis/common/v3/search?query=${query}&limit=20&type=player`)
  const wanted = exactTradeIdentityName(participant.name)
  const exactById = new Map()
  for (const item of data.items || []) {
    const id = espnSearchStableItemId(item)
    if (!id || !espnSearchMatchesLeague(item, league) || exactTradeIdentityName(item.displayName || item.name) !== wanted) continue
    if (!exactById.has(id)) exactById.set(id, item)
  }
  if (exactById.size !== 1) {
    const reason = exactById.size > 1 ? 'Multiple exact league matches returned' : 'No exact league identity match with a stable ID returned'
    return { unresolved: true, reason }
  }
  const [id, player] = exactById.entries().next().value
  return { kind: 'espn', id, league, player }
}

async function loadTradeIntelligence(participants, league) {
  return Promise.all(participants.slice(0, 8).map(async participant => {
    try {
      const selection = participant.kind === 'nhl'
        ? { kind: 'nhl', id: String(participant.id), player: { displayName: participant.name } }
        : await resolveEspnTradeSelection(participant, league)
      if (!selection || selection.unresolved) return { participant, selection: null, unresolved: selection?.reason || 'Stable identity unavailable' }
      const data = await loadPlayerProfile(selection)
      return { participant, selection, data }
    } catch (error) {
      return { participant, selection: null, unresolved: error?.message || 'Player data could not be loaded' }
    }
  }))
}

function useTradeIntelligence(participants, league, open) {
  const identity = participants.slice(0, 8).map(tradeParticipantKey).join('|')
  return useQuery({
    queryKey: [ID, 'trade-player-intelligence', league?.id || 'nhl', identity],
    queryFn: () => loadTradeIntelligence(participants, league),
    enabled: Boolean(open && participants.length),
    staleTime: 30 * 60 * 1000,
    retry: 0
  })
}

function espnStatsSnapshot(stats) {
  const selectedName = stats?.filters?.find(filter => filter.name === 'category')?.value
  if (!selectedName) return null
  const category = (stats.categories || []).find(candidate => candidate.name === selectedName)
  const row = category?.statistics?.[0]
  if (!row?.season || !Array.isArray(row.stats)) return null
  const labels = category.labels || []
  const displayNames = category.displayNames || labels
  return {
    season: row.season.displayName || String(row.season.year || ''),
    stats: row.stats.map((value, index) => ({
      key: labels[index] || displayNames[index] || `stat-${index}`,
      label: displayNames[index] || labels[index] || `Stat ${index + 1}`,
      value
    })).filter(stat => stat.value != null && stat.value !== '')
  }
}

function tradeProfileSnapshot(entry) {
  if (!entry?.data || !entry.selection) return null
  if (entry.data.kind === 'nhl') {
    const landing = entry.data.landing || {}
    const stats = Object.entries(landing.featuredStats?.regularSeason?.subSeason || {}).map(([key, value]) => ({
      key,
      label: NHL_STAT_LABELS[key] || titleCaseStat(key),
      value: formatNhlStat(key, value)
    }))
    return {
      name: `${local(landing.firstName) || ''} ${local(landing.lastName) || ''}`.trim() || entry.participant.name,
      headshot: landing.headshot,
      team: local(landing.fullTeamName) || 'No current NHL club returned',
      teamLogo: landing.teamLogo,
      position: landing.position || 'Position unavailable',
      number: landing.sweaterNumber ? `#${landing.sweaterNumber}` : '',
      status: landing.isActive === true ? 'Active' : landing.isActive === false ? 'Inactive' : 'Status unavailable',
      season: formatNhlSeason(landing.featuredStats?.season),
      stats
    }
  }
  const athlete = entry.data.profile?.athlete || entry.selection.player || {}
  const summary = athlete.statsSummary || {}
  const fallback = (summary.statistics || []).length ? null : espnStatsSnapshot(entry.data.stats)
  return {
    name: athlete.displayName || athlete.fullName || entry.participant.name,
    headshot: athlete.headshot?.href,
    team: athlete.team?.displayName || 'No current club returned',
    teamLogo: athlete.team?.logos?.[0]?.href,
    position: athlete.position?.displayName || athlete.position?.abbreviation || 'Position unavailable',
    number: playerJersey(athlete.displayJersey || athlete.jersey),
    status: athlete.status?.name || athlete.status?.type || (athlete.active === true ? 'Active' : athlete.active === false ? 'Inactive' : 'Status unavailable'),
    season: summary.displayName || fallback?.season || 'Season unavailable',
    stats: (summary.statistics || []).length ? (summary.statistics || []).map(stat => ({
      key: stat.name || stat.abbreviation || stat.displayName,
      label: stat.shortDisplayName || stat.abbreviation || stat.displayName,
      value: stat.displayValue,
      rank: stat.rankDisplayValue,
      description: stat.description
    })) : fallback?.stats || []
  }
}
function TradeParticipantCard({ entry, onOpenProfile, onInspect }) {
  const snapshot = tradeProfileSnapshot(entry)
  if (!snapshot) return jsxs('article', { className: 'trade-player-card is-unresolved', children: [
    jsx('div', { className: 'trade-player-placeholder', children: jsx(Users, { className: 'size-5' }) }),
    jsxs('div', { className: 'trade-player-card-copy', children: [jsx('small', { children: entry.participant.role }), jsx('h3', { children: entry.participant.name }), jsx(Badge, { variant: 'outline', children: 'IDENTITY UNRESOLVED' }), jsx('p', { children: entry.unresolved || 'The source did not expose a stable athlete identity.' })] })
  ] })
  return jsxs('article', { className: 'trade-player-card', children: [
    snapshot.headshot ? jsx('img', { alt: '', src: snapshot.headshot }) : jsx('div', { className: 'trade-player-placeholder', children: jsx(Users, { className: 'size-5' }) }),
    jsxs('div', { className: 'trade-player-card-copy', children: [
      jsx('small', { children: entry.participant.role }),
      jsx('button', { 'aria-label': `Open full profile for ${snapshot.name}`, className: 'trade-player-name-button', onClick: () => onOpenProfile(entry.selection), type: 'button', children: jsx('h3', { children: snapshot.name }) }),
      jsx('p', { children: [snapshot.position, snapshot.number, snapshot.team, snapshot.season].filter(Boolean).join(' · ') }),
      jsxs('button', { 'aria-label': `Inspect current status for ${snapshot.name}: ${snapshot.status}`, className: 'trade-player-status', onClick: () => onInspect({ kind: 'status', label: snapshot.status, type: 'CURRENT STATUS', description: `${snapshot.name} · ${snapshot.team}`, note: 'This status is current source data and is not claimed as the player’s status on the historical transaction date.' }), type: 'button', children: [jsx(Badge, { variant: snapshot.status === 'Active' ? 'secondary' : 'outline', children: snapshot.status.toUpperCase() }), snapshot.teamLogo ? jsx('img', { alt: '', src: snapshot.teamLogo }) : null] }),
      snapshot.stats.length ? jsx('div', { className: 'trade-player-stat-strip', children: snapshot.stats.slice(0, 6).map(stat => jsxs('button', { 'aria-label': `Inspect ${stat.label} for ${snapshot.name}: ${stat.value ?? 'unavailable'}`, onClick: () => onInspect({ kind: 'metric', label: `${stat.label}: ${stat.value ?? '—'}`, type: snapshot.season || 'LATEST AVAILABLE', description: `${snapshot.name} · ${snapshot.position}`, note: [stat.description, stat.rank ? `Source rank: ${stat.rank}.` : '', `Source season: ${snapshot.season || 'unavailable'}.`].filter(Boolean).join(' ') }), title: stat.label, type: 'button', children: [jsx('small', { children: stat.label }), jsx('strong', { children: stat.value ?? '—' }), stat.rank ? jsx('em', { children: stat.rank }) : null] }, stat.key)) }) : jsx('button', { className: 'trade-player-no-stats', onClick: () => onInspect({ kind: 'metric', label: 'No statistical snapshot', type: snapshot.season || 'LATEST AVAILABLE', note: `The source returned identity and status for ${snapshot.name}, but no compatible latest-available metric snapshot.` }), type: 'button', children: 'No latest-available statistical snapshot was returned.' }),
      jsx(Button, { className: 'trade-player-profile-button', onClick: () => onOpenProfile(entry.selection), size: 'sm', variant: 'outline', children: 'Open full profile' })
    ] })
  ] })
}

function tradeComparisonSeasonContext(snapshots) {
  const values = snapshots.map(snapshot => String(snapshot?.season || 'Season unavailable'))
  const known = values.filter(value => value !== 'Season unavailable')
  const unique = new Set(known)
  return {
    sameSeason: known.length === snapshots.length && unique.size === 1,
    label: known.length === snapshots.length && unique.size === 1 ? known[0] : '',
    summary: snapshots.map((snapshot, index) => `${snapshot?.name || `Player ${index + 1}`}: ${values[index]}`).join(' · ')
  }
}

function TradeComparisonTable({ entries, onOpenProfile }) {
  const resolved = entries.map(entry => ({ entry, snapshot: tradeProfileSnapshot(entry) })).filter(item => item.snapshot)
  if (resolved.length < 2) return jsx('p', { className: 'trade-comparison-note', children: 'At least two source-resolved players are required for side-by-side statistical comparison.' })
  const seasonContext = tradeComparisonSeasonContext(resolved.map(item => item.snapshot))
  const metrics = new Map()
  for (const item of resolved) {
    const seen = new Set()
    for (const stat of item.snapshot.stats) {
      const key = String(stat.key || stat.label).toLowerCase()
      if (seen.has(key)) continue
      seen.add(key)
      if (!metrics.has(key)) metrics.set(key, { key, label: stat.label, count: 0 })
      metrics.get(key).count += 1
    }
  }
  const comparable = [...metrics.values()].filter(metric => metric.count >= 2).slice(0, 12)
  if (!comparable.length) return jsx('p', { className: 'trade-comparison-note', children: 'These players have different role-specific stat sets, so SportTracker will not manufacture an apples-to-oranges comparison. Open either full profile for complete metrics.' })
  return jsxs('section', { className: 'trade-comparison-table', children: [
    jsxs('header', { children: [jsx('h3', { children: 'Latest available matching metrics' }), jsx('small', { children: seasonContext.sameSeason ? `Source season: ${seasonContext.label}. Only identically named metrics are aligned.` : `Source seasons differ — ${seasonContext.summary}. Values are latest available and are not presented as same-season performance.` })] }),
    jsx('div', { className: 'trade-comparison-scroll', children: jsxs('table', { children: [
      jsx('caption', { className: 'sr-only', children: `Latest available matching player metrics. ${seasonContext.summary}` }),
      jsx('thead', { children: jsxs('tr', { children: [jsx('th', { scope: 'col', children: 'Metric' }), ...resolved.map(item => jsx('th', { scope: 'col', children: jsxs('button', { 'aria-label': `Open full profile for ${item.snapshot.name}`, className: 'trade-comparison-player-head', onClick: () => onOpenProfile(item.entry.selection), type: 'button', children: [jsx('strong', { children: item.snapshot.name }), jsx('small', { children: item.snapshot.season || 'Season unavailable' })] }) }, tradeParticipantKey(item.entry.participant)))] }) }),
      jsx('tbody', { children: comparable.map(metric => jsxs('tr', { children: [jsx('th', { scope: 'row', children: metric.label }), ...resolved.map(item => {
        const stat = item.snapshot.stats.find(value => String(value.key || value.label).toLowerCase() === metric.key)
        return jsx('td', { children: stat?.value ?? '—' }, tradeParticipantKey(item.entry.participant))
      })] }, metric.key)) })
    ] }) })
  ] })
}

function TradeIntelligenceDialog({ title, date, source, participants, league, open, onOpenChange, onOpenProfile }) {
  const query = useTradeIntelligence(participants, league, open)
  const entries = query.data || []
  const [context, setContext] = useState(null)
  const contextFocus = useDialogFocusReturn()
  const openContext = value => { contextFocus.remember(); setContext(value) }
  const closeContext = next => { if (!next) { setContext(null); contextFocus.restore() } }
  return jsx(Dialog, { open, onOpenChange, children: jsx(DialogContent, { className: 'trade-intelligence-dialog max-w-6xl p-0', children: jsxs('div', { className: 'trade-intelligence-shell', children: [
    jsx(DialogHeader, { className: 'trade-intelligence-header', children: jsxs('div', { children: [jsx(DialogTitle, { children: 'Trade player intelligence' }), jsx(DialogDescription, { children: `${formatDate(date, { year: 'numeric', month: 'short', day: 'numeric' })} · ${source}. Current status and latest-available comparisons are loaded from official/source-backed player records.` })] }) }),
    jsx('div', { className: 'trade-intelligence-scroll', children: jsxs('div', { className: 'trade-intelligence-body', children: [
      jsxs('section', { className: 'trade-intelligence-deal', children: [jsx(GitFork, { className: 'size-5' }), jsxs('span', { className: 'trade-intelligence-deal-copy', children: [jsx('small', { children: league?.id === 'mls' ? 'COMPLETED TRANSFER' : 'COMPLETED TRADE' }), jsx('strong', { children: title })] }), jsx(Badge, { variant: 'outline', children: `${participants.length} SOURCE-LINKED PLAYER${participants.length === 1 ? '' : 'S'}` })] }),
      participants.length > 8 ? jsx('p', { className: 'trade-comparison-note', children: `The source links ${participants.length} players. The first eight are loaded to bound network and rendering cost.` }) : null,
      query.isLoading ? jsxs('div', { className: 'trade-player-grid', children: [jsx(LoadingBlock, { className: 'h-64' }), jsx(LoadingBlock, { className: 'h-64' })] }) : null,
      query.isError ? jsx(DataError, { onRetry: () => query.refetch() }) : null,
      entries.length ? jsx('div', { className: 'trade-player-grid', children: entries.map(entry => jsx(TradeParticipantCard, { entry, onInspect: openContext, onOpenProfile }, tradeParticipantKey(entry.participant))) }) : null,
      entries.length ? jsx(TradeComparisonTable, { entries, onOpenProfile }) : null,
      jsx('p', { className: 'trade-intelligence-disclosure', children: 'Identity safety: stable source IDs are preserved. NHL and ESPN IDs are used directly; MLB and other cross-source participants open an ESPN profile only after exactly one same-league exact-name match. Ambiguous identities stay unresolved.' })
    ] }) }),
    jsx(DialogFooter, { className: 'trade-intelligence-footer', children: jsx(Button, { onClick: () => onOpenChange(false), children: 'Close trade intelligence' }) }),
    context ? jsx(TradeContextDialog, { context, onOpenChange: closeContext, open: true }) : null
  ] }) }) })
}

function flattenAthletes(data) {
  const output = []
  const walk = value => {
    if (!value) return
    if (Array.isArray(value)) return value.forEach(walk)
    if (value.items) return walk(value.items)
    if (value.athletes) return walk(value.athletes)
    if (value.displayName || value.fullName) output.push(value)
  }
  walk(data?.athletes || data?.positionGroups || [])
  return [...new Map(output.map(player => [player.id || player.uid || player.displayName, player])).values()]
}

function genericTradeCutoff(rangeId) {
  const range = TRADE_RANGES.find(item => item.id === rangeId) || TRADE_RANGES[2]
  return range.days == null ? null : Date.now() - range.days * 86400000
}

function genericTradeYears(rangeId) {
  const year = new Date().getFullYear()
  if (rangeId === 'all') return Array.from({ length: Math.max(1, year - 2015) }, (_, index) => year - index)
  return [year, year - 1]
}

function groupMlbTradeTransactions(data) {
  const groups = new Map()
  for (const row of Array.isArray(data?.transactions) ? data.transactions : []) {
    if (row?.typeCode !== 'TR' || row.id == null) continue
    const id = String(row.id)
    if (!groups.has(id)) groups.set(id, {
      id,
      date: row.date || row.effectiveDate || '',
      description: row.description || '',
      people: [],
      rows: [],
      teams: []
    })
    const group = groups.get(id)
    group.rows.push(row)
    if (!group.description && row.description) group.description = row.description
    if (!group.date && (row.date || row.effectiveDate)) group.date = row.date || row.effectiveDate
    if (row.person?.id && !group.people.some(person => String(person.id) === String(row.person.id))) group.people.push(row.person)
    for (const team of [row.fromTeam, row.toTeam]) {
      if (team?.id && !group.teams.some(candidate => String(candidate.id) === String(team.id))) group.teams.push(team)
    }
  }
  return [...groups.values()]
}

function mlbTradeSourceUrl(teamId, year) {
  const now = new Date()
  const currentYear = now.getUTCFullYear()
  const end = year === currentYear
    ? `${String(now.getUTCMonth() + 1).padStart(2, '0')}/${String(now.getUTCDate()).padStart(2, '0')}/${currentYear}`
    : `12/31/${year}`
  return `https://statsapi.mlb.com/api/v1/transactions?teamId=${encodeURIComponent(teamId)}&transactionTypes=TR&startDate=01/01/${year}&endDate=${end}`
}

function mlbProviderTeam(value) {
  if (!value) return null
  const local = GENERIC_TEAMS.mlb.find(team => MLB_STATS_TEAM_IDS[team.abbr] === Number(value.id))
  return local || genericProviderTeam(GENERIC_LEAGUES.mlb, value)
}

function mlbPersonlessAssetLabels(description) {
  const matches = String(description || '').match(/\b(?:future considerations?|cash considerations?|player to be named later|cash)\b/gi) || []
  return [...new Map(matches.map(label => [label.toLowerCase(), label])).values()]
}

function normalizeMlbTradePayload(teamId, data) {
  const selected = genericTeam('mlb', teamId)
  const selectedStatsId = MLB_STATS_TEAM_IDS[selected?.abbr]
  return groupMlbTradeTransactions(data).map(group => {
    const teams = group.teams.map(mlbProviderTeam).filter(Boolean)
    const counterparties = teams.filter(team => team.id !== selected?.id)
    const incoming = []
    const outgoing = []
    const addUnique = (list, value) => {
      if (value && !list.some(item => item.toLowerCase() === value.toLowerCase())) list.push(value)
    }
    for (const row of group.rows.filter(candidate => !candidate.person?.id)) {
      const labels = mlbPersonlessAssetLabels(row.description || group.description)
      const assets = labels.length ? labels : ['Unspecified non-player consideration (exact wording in evidence)']
      const target = Number(row.toTeam?.id) === selectedStatsId ? incoming : Number(row.fromTeam?.id) === selectedStatsId ? outgoing : null
      if (target) assets.forEach(asset => addUnique(target, asset))
    }
    const participants = group.people.filter(person => person.fullName).map(person => {
      const row = group.rows.find(candidate => String(candidate.person?.id || '') === String(person.id))
      const fromId = Number(row?.fromTeam?.id)
      const toId = Number(row?.toTeam?.id)
      if (toId === selectedStatsId) addUnique(incoming, person.fullName)
      if (fromId === selectedStatsId) addUnique(outgoing, person.fullName)
      return {
        kind: 'espn',
        id: null,
        name: person.fullName,
        role: toId === selectedStatsId ? `${selected?.abbr || 'Selected team'} receives` : fromId === selectedStatsId ? `${selected?.abbr || 'Selected team'} sends` : 'Structured MLB trade participant',
        sourceId: String(person.id),
        confidence: 'Structured MLB person ID; exact ESPN profile match required'
      }
    })
    return {
      id: `mlb:${group.id}`,
      transactionId: group.id,
      date: group.date,
      kind: 'trade',
      selected,
      counterparties,
      participants,
      packages: {
        selectedReceives: incoming.join(', '),
        selectedSends: outgoing.join(', '),
        otherLabel: counterparties[0]?.name || 'Other participating club',
        direction: 'official'
      },
      description: group.description,
      source: 'Official MLB transaction ledger',
      sourceUrl: data._sourceUrl || 'https://statsapi.mlb.com/api/v1/transactions',
      confidence: 'Official structured trade ID'
    }
  })
}

async function settleWithConcurrency(values, limit, worker) {
  const results = new Array(values.length)
  let nextIndex = 0
  const run = async () => {
    while (nextIndex < values.length) {
      const index = nextIndex++
      try {
        results[index] = { status: 'fulfilled', value: await worker(values[index], index) }
      } catch (reason) {
        results[index] = { status: 'rejected', reason }
      }
    }
  }
  await Promise.all(Array.from({ length: Math.min(Math.max(1, limit), values.length) }, run))
  return results
}

function useGenericTrades(league, teamId, rangeId, enabled) {
  return useQuery({
    queryKey: [ID, league.id, 'completed-trades', teamId, rangeId],
    enabled,
    queryFn: async () => {
      const years = genericTradeYears(rangeId)
      const selected = genericTeam(league.id, teamId)
      const mlbStatsTeamId = league.id === 'mlb' ? MLB_STATS_TEAM_IDS[selected?.abbr] : null
      if (league.id === 'mlb' && !mlbStatsTeamId) throw new Error('Official MLB team identity unavailable')
      const jobs = await settleWithConcurrency(years, 3, async year => {
        if (league.id !== 'mlb') return fetchEspn(`${espnBase(league)}/transactions?limit=1000&team=${encodeURIComponent(teamId)}&season=${year}`)
        const sourceUrl = mlbTradeSourceUrl(mlbStatsTeamId, year)
        const data = await fetchJson(sourceUrl)
        return { ...data, _sourceUrl: sourceUrl, requestedYear: { year } }
      })
      const fulfilled = jobs.filter(job => job.status === 'fulfilled').map(job => job.value)
      if (!fulfilled.length) throw jobs.find(job => job.status === 'rejected')?.reason || new Error('Trade archive unavailable')
      const items = fulfilled.flatMap(data => league.id === 'mlb' ? normalizeMlbTradePayload(teamId, data) : normalizeGenericTradePayload(league, teamId, data))
      const cutoff = genericTradeCutoff(rangeId)
      const filtered = cutoff == null ? items : items.filter(item => Date.parse(item.date) >= cutoff)
      return {
        items: [...new Map(filtered.map(item => [item.id, item])).values()].sort((a, b) => Date.parse(b.date) - Date.parse(a.date)),
        failedYears: jobs.filter(job => job.status === 'rejected').length,
        years: fulfilled.map(data => data.requestedYear?.year).filter(Boolean)
      }
    },
    staleTime: 10 * 60 * 1000,
    retry: 2
  })
}

function splitTransactionSentences(description) {
  return String(description || '').split(/\.\s+(?=[A-Z])/).map(part => part.trim().replace(/\.$/, '')).filter(Boolean)
}

function isCompletedGenericTradeSentence(sentence) {
  const text = String(sentence || '').trim()
  if (!text) return false
  return /^(?:Acquired|Obtained)\b.+\bfrom\b.+\b(?:in exchange for|for|as part of (?:a|the) .+ trade)\b/i.test(text)
    || /^Traded\b.+\bto\b.+\b(?:in exchange for|for)\b/i.test(text)
    || /\b(?:three|four|five)-team trade\b/i.test(text) && /\b(?:acquired|received|sent|traded)\b/i.test(text)
    || /\bcompleted (?:a|the) trade\b/i.test(text)
}

function genericProviderTeam(league, value) {
  if (!value) return null
  if (typeof value === 'string') return { id: value, name: value, short: value, abbr: value.slice(0, 4).toUpperCase(), logo: '' }
  const local = genericTeam(league.id, value.id)
  return local || {
    id: String(value.id || value.displayName || value.name || ''),
    name: value.displayName || value.name || 'Unknown club',
    short: value.name || value.displayName || 'Unknown club',
    abbr: value.abbreviation || value.name?.slice(0, 4).toUpperCase() || 'CLUB',
    logo: value.logo || value.logos?.find(item => item.rel?.includes('default'))?.href || value.logos?.[0]?.href || ''
  }
}

function genericTradeCounterparties(league, teamId, text) {
  const source = String(text || '')
  const teams = GENERIC_TEAMS[league.id] || []
  const locationCounts = new Map()
  for (const team of teams) {
    const location = String(team.location || '').toLocaleLowerCase('en-US')
    if (location) locationCounts.set(location, (locationCounts.get(location) || 0) + 1)
  }
  const matches = []
  for (const team of teams.filter(candidate => candidate.id !== String(teamId))) {
    const location = String(team.location || '')
    const aliases = [team.name, team.short]
    if (location && locationCounts.get(location.toLocaleLowerCase('en-US')) === 1) aliases.push(location)
    let best = null
    for (const alias of [...new Set(aliases.filter(value => value && value.length >= 3))].sort((a, b) => b.length - a.length)) {
      const escaped = alias.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
      const match = new RegExp(`(^|[^\\p{L}\\p{N}])${escaped}(?=$|[^\\p{L}\\p{N}])`, 'iu').exec(source)
      if (!match) continue
      const candidate = { team, alias, index: match.index + match[1].length }
      if (!best || alias.length > best.alias.length) best = candidate
    }
    if (best) matches.push(best)
  }
  return matches.sort((a, b) => a.index - b.index || b.alias.length - a.alias.length).map(match => match.team)
}

function parseGenericTradePackages(sentence, selected, counterparties) {
  const acquired = sentence.match(/^Acquired\s+(.+?)\s+from\s+(.+?)\s+(?:in exchange for|for)\s+(.+)$/i)
  if (acquired) return { selectedReceives: acquired[1], selectedSends: acquired[3], otherLabel: counterparties[0]?.name || acquired[2], direction: 'acquired' }
  const traded = sentence.match(/^Traded\s+(.+?)\s+to\s+(.+?)\s+(?:in exchange for|for)\s+(.+)$/i)
  if (traded) return { selectedReceives: traded[3], selectedSends: traded[1], otherLabel: counterparties[0]?.name || traded[2], direction: 'traded' }
  return { selectedReceives: '', selectedSends: '', otherLabel: counterparties[0]?.name || 'Other participating club', direction: 'verified' }
}

function mlsTransferTerms(transaction) {
  const display = String(transaction?.displayAmount || '').trim()
  if (display && !/^undisclosed$/i.test(display)) {
    if (/^\d+(?:\.\d+)?$/.test(display)) return `Reported amount ${new Intl.NumberFormat('en-US', { maximumFractionDigits: 2 }).format(Number(display))} (currency not specified)`
    return display
  }
  const raw = transaction?.type?.text || transaction?.type?.displayName || transaction?.type?.name || transaction?.type || transaction?.amount
  if (typeof raw === 'number' || /^\d+(?:\.\d+)?$/.test(String(raw || '').trim())) {
    return `Reported amount ${new Intl.NumberFormat('en-US', { maximumFractionDigits: 2 }).format(Number(raw))} (currency not specified)`
  }
  return String(raw || 'Undisclosed terms')
}

function normalizeGenericTradePayload(league, teamId, data) {
  const selected = genericTeam(league.id, teamId) || genericProviderTeam(league, data.team)
  if (league.id === 'mls') {
    const groups = data.transactions && !Array.isArray(data.transactions) ? data.transactions : { in: [], out: [] }
    return ['in', 'out'].flatMap(direction => (groups[direction] || []).map((transaction, index) => {
      const from = genericProviderTeam(league, transaction.from)
      const to = genericProviderTeam(league, transaction.to)
      const athlete = transaction.athlete?.displayName || 'Unspecified player'
      const fee = mlsTransferTerms(transaction)
      return {
        id: `mls:${teamId}:${transaction.date}:${transaction.athlete?.id || athlete}:${direction}:${index}`,
        date: transaction.date,
        kind: 'transfer',
        selected,
        counterparties: [direction === 'in' ? from : to].filter(Boolean),
        from,
        to,
        athlete,
        athleteId: transaction.athlete?.id ? String(transaction.athlete.id) : null,
        fee,
        description: `${athlete} moved from ${from?.name || 'an external club'} to ${to?.name || 'an external club'} (${fee}).`,
        source: 'ESPN transfer ledger',
        sourceUrl: 'https://www.espn.com/soccer/transfers',
        confidence: 'Structured ledger'
      }
    }))
  }
  const transactions = Array.isArray(data.transactions) ? data.transactions : []
  return transactions.flatMap((transaction, index) => splitTransactionSentences(transaction.description).filter(isCompletedGenericTradeSentence).map((sentence, sentenceIndex) => {
    const counterparties = genericTradeCounterparties(league, teamId, sentence)
    return {
      id: `${league.id}:${teamId}:${transaction.date}:${index}:${sentenceIndex}:${sentence.toLowerCase().replace(/\W+/g, '-').slice(0, 80)}`,
      date: transaction.date,
      kind: 'trade',
      selected,
      counterparties,
      packages: parseGenericTradePackages(sentence, selected, counterparties),
      description: `${sentence}.`,
      source: 'ESPN team transaction ledger',
      sourceUrl: `https://www.espn.com/${league.league}/transactions`,
      confidence: 'Structured ledger'
    }
  }))
}

function normalizeMlsEditorialTransfers(league, team, news, rangeId, ledgerItems) {
  if (league.id !== 'mls') return []
  const cutoff = genericTradeCutoff(rangeId)
  const reject = /\b(?:rumou?r|could|might|may|target|interest(?:ed)?|eyeing|expected|close to|set to|sources?:|report:|tracker|grades?|preview|window|gamble)\b/i
  const complete = /\b(?:acquires?|acquired|signs?|signed|transfers?|transferred|sells?|sold)\s+[A-ZÀ-ÖØ-Þ][\p{L}'’.-]+/u
  return (news?.articles || []).filter(article => !cutoff || Date.parse(article.published) >= cutoff).filter(article => {
    const headline = article.headline || ''
    return complete.test(headline) && !reject.test(headline) && !/\bre-?signs?\b/i.test(headline) && genericArticleMatchesTeam(article, league, team.id)
  }).filter(article => {
    const date = String(article.published || '').slice(0, 10)
    return !ledgerItems.some(item => String(item.date || '').slice(0, 10) === date && item.description.toLowerCase().includes(String(article.headline || '').split(/\s+/).pop().toLowerCase()))
  }).map(article => ({
    id: `mls-editorial:${article.id || article.headline}`,
    date: article.published,
    kind: 'transfer',
    selected: team,
    counterparties: genericTradeCounterparties(league, team.id, `${article.headline} ${article.description}`),
    athlete: article.headline,
    fee: 'Terms in source',
    description: article.description || article.headline,
    source: 'ESPN editorial confirmation',
    sourceUrl: article.links?.web?.href || '',
    confidence: 'Editorial confirmation'
  }))
}

function GenericTradeCard({ item, league }) {
  const [intelligenceOpen, setIntelligenceOpen] = useState(false)
  const [selectedPlayer, setSelectedPlayer] = useState(null)
  const [selectedTeam, setSelectedTeam] = useState(null)
  const [context, setContext] = useState(null)
  const intelligenceFocus = useDialogFocusReturn()
  const playerFocus = useDialogFocusReturn()
  const teamFocus = useDialogFocusReturn()
  const contextFocus = useDialogFocusReturn()
  const openIntelligence = () => { intelligenceFocus.remember(); setIntelligenceOpen(true) }
  const closeIntelligence = next => { if (!next) { setIntelligenceOpen(false); intelligenceFocus.restore() } }
  const openPlayer = selection => { playerFocus.remember(); setSelectedPlayer(selection) }
  const closePlayer = next => { if (!next) { setSelectedPlayer(null); playerFocus.restore() } }
  const openTeamIntelligence = selected => { teamFocus.remember(); setSelectedTeam(selected) }
  const closeTeamIntelligence = next => { if (!next) { setSelectedTeam(null); teamFocus.restore() } }
  const openContext = value => { contextFocus.remember(); setContext(value) }
  const closeContext = next => { if (!next) { setContext(null); contextFocus.restore() } }
  const transfer = item.kind === 'transfer'
  const other = item.counterparties?.[0]
  const participants = genericTradeParticipants(item, league)
  const teamButton = (team, role) => team ? jsxs('button', {
    'aria-label': `Open team intelligence for ${team.name}`,
    className: 'sport-trade-team-button',
    onClick: () => openTeamIntelligence({ team, role }),
    type: 'button',
    children: [jsx(GenericTeamMark, { team }), jsx('strong', { children: team.name })]
  }) : jsxs('span', { children: [jsx('span', { className: 'sport-team-logo sport-team-fallback', children: '?' }), jsx('strong', { children: item.packages?.otherLabel || 'Other participating club' })] })
  return jsxs('div', {
    className: 'contents',
    children: [
      jsxs('article', {
        className: 'sport-trade-card',
        children: [
          jsxs('header', { children: [jsxs('span', { children: [jsx(Badge, { variant: 'secondary', children: transfer ? 'COMPLETED TRANSFER' : 'COMPLETED TRADE' }), jsx('button', { 'aria-label': `Inspect transaction date ${formatDate(item.date, { year: 'numeric', month: 'short', day: 'numeric' })}`, className: 'trade-date-button', onClick: () => openContext({ kind: 'date', date: item.date, label: formatDate(item.date, { year: 'numeric', month: 'long', day: 'numeric' }), source: item.source }), type: 'button', children: formatDate(item.date, { year: 'numeric', month: 'short', day: 'numeric' }) }), jsx(Badge, { variant: 'outline', children: item.confidence }), participants.length ? jsx(Badge, { variant: 'outline', children: `${participants.length} PLAYER${participants.length === 1 ? '' : 'S'} LINKED` }) : null] }), jsx('h3', { children: item.description })] }),
          participants.length ? jsxs('div', { className: 'sport-trade-player-action', children: [jsxs('span', { children: [jsx(Users, { className: 'size-4' }), jsxs('span', { children: [jsx('strong', { children: participants.length > 1 ? 'Player comparison available' : 'Player status available' }), jsx('small', { children: 'Current team, status, latest available stats, and complete embedded profiles' })] })] }), jsx(Button, { onClick: openIntelligence, size: 'sm', variant: 'secondary', children: participants.length > 1 ? 'Status & compare' : 'View player status' })] }) : null,
          jsx('details', { children: [jsx('summary', { children: jsxs('span', { children: [jsx(GitBranch, { className: 'size-3.5' }), 'View verified movement'] }) }), jsxs('div', { className: 'sport-trade-details', children: [
            transfer && item.from && item.to ? jsxs('div', { className: 'sport-trade-route', children: [teamButton(item.from, 'Sending club'), jsx(ChevronRight, { className: 'size-4' }), teamButton(item.to, 'Receiving club')] }) : jsxs('div', { className: 'sport-trade-route', children: [teamButton(item.selected, 'Selected team'), jsx(GitFork, { className: 'size-4' }), teamButton(other, 'Counterparty')] }),
            transfer ? jsxs('div', { className: 'sport-trade-assets', children: [jsxs('span', { children: [jsx('small', { children: 'PLAYER / MOVEMENT' }), jsx(TradeAssetButtons, { direction: item.from && item.to ? `${item.from.name} → ${item.to.name}` : 'Completed transfer', onInspect: openContext, onPlayer: openIntelligence, participants, value: item.athlete || item.description })] }), jsxs('span', { children: [jsx('small', { children: 'TERMS / FEE' }), jsx(TradeAssetButtons, { direction: 'Transfer terms', onInspect: openContext, participants, value: item.fee || 'Terms not stated in source record' })] })] }) : item.packages?.selectedReceives || item.packages?.selectedSends ? jsxs('div', { className: 'sport-trade-assets', children: [jsxs('span', { children: [jsx('small', { children: `${item.selected?.abbr || 'TEAM'} RECEIVES` }), jsx(TradeAssetButtons, { direction: `${item.selected?.abbr || 'Selected team'} receives`, onInspect: openContext, onPlayer: openIntelligence, participants, value: item.packages.selectedReceives || 'See exact evidence' })] }), jsxs('span', { children: [jsx('small', { children: `${item.selected?.abbr || 'TEAM'} SENDS` }), jsx(TradeAssetButtons, { direction: `${item.selected?.abbr || 'Selected team'} sends`, onInspect: openContext, onPlayer: openIntelligence, participants, value: item.packages.selectedSends || 'See exact evidence' })] })] }) : jsx('button', { className: 'sport-trade-evidence trade-entity-button', onClick: () => openContext({ kind: 'evidence', date: item.date, description: item.description, label: item.description, source: item.source, sourceUrl: item.sourceUrl, confidence: item.confidence }), type: 'button', children: item.description }),
            !participants.length ? jsx('p', { className: 'trade-comparison-note', children: 'This source entry does not expose a safely resolvable player identity. SportTracker will not guess from a partial or non-player asset description.' }) : null,
            jsxs('footer', { children: [jsx(CheckCircle2, { className: 'size-3.5' }), jsx('span', { children: item.source }), jsx(Button, { onClick: () => openContext({ kind: 'evidence', date: item.date, description: item.description, label: item.description, source: item.source, sourceUrl: item.sourceUrl, confidence: item.confidence }), size: 'sm', variant: 'ghost', children: 'Inspect evidence' })] })
          ] })] })
        ]
      }),
      intelligenceOpen && participants.length ? jsx(TradeIntelligenceDialog, { date: item.date, league, onOpenChange: closeIntelligence, onOpenProfile: openPlayer, open: true, participants, source: item.source, title: item.description }) : null,
      selectedPlayer ? jsx(PlayerProfileDialog, { closeLabel: 'Back to trade intelligence', onOpenChange: closePlayer, open: true, selection: selectedPlayer }) : null,
      selectedTeam ? jsx(TeamQuickViewDialog, { context: { description: item.description, role: selectedTeam.role }, league, onOpenChange: closeTeamIntelligence, open: true, team: selectedTeam.team }) : null,
      context ? jsx(TradeContextDialog, { context, onOpenChange: closeContext, open: true }) : null
    ]
  })
}

function GenericTrades({ league, team, news, query, rangeId }) {
  const [visibleCount, setVisibleCount] = useState(24)
  const [graphOpen, setGraphOpen] = useState(false)
  const graphFocus = useDialogFocusReturn()
  const openGraph = () => { graphFocus.remember(); setGraphOpen(true) }
  const closeGraph = next => { if (!next) { setGraphOpen(false); graphFocus.restore() } }
  useEffect(() => setVisibleCount(24), [league.id, team.id, rangeId])
  const ledger = query.data?.items || []
  const editorial = normalizeMlsEditorialTransfers(league, team, news, rangeId, ledger)
  const items = [...ledger, ...editorial].sort((a, b) => Date.parse(b.date) - Date.parse(a.date))
  useEffect(() => {
    if (query.isSuccess && items.length) recordTransactionGraph(league.id, items.map(item => ({ ...item, participants: genericTradeParticipants(item, league) })))
  }, [league.id, team.id, rangeId, query.data, query.isSuccess, news])
  const visibleItems = items.slice(0, visibleCount)
  return jsxs('div', { className: 'space-y-3', children: [
    jsxs('section', { className: 'sport-trade-toolbar', children: [jsxs('span', { children: [jsx(GitFork, { className: 'size-4' }), jsxs('span', { children: [jsx('strong', { children: transferLabel(league) }), jsx('small', { children: `${team.name} only · completed movements, not rumors or routine roster transactions` })] })] }), jsxs('div', { className: 'trade-range-picker', children: [jsx('strong', { children: 'Timeline range' }), jsx(SegmentedControl, { onChange: range => setGenericTradeRange(league.id, range), options: TRADE_RANGES, value: rangeId })] }), jsx(Button, { onClick: openGraph, size: 'sm', variant: 'outline', children: 'Open transaction graph' })] }),
    jsx('p', { className: 'sport-trade-disclosure', children: league.id === 'mls'
      ? 'MLS uses completed transfer-ledger records plus strict team-editorial confirmations when the current ledger is delayed. Loans and undisclosed fees remain labeled as supplied.'
      : league.id === 'mlb'
        ? 'Official MLB transaction records with type TR are grouped by stable transaction ID. Player IDs, both teams, exact source prose, and personless cash/consideration rows are preserved.'
        : 'Filtered from the selected team’s transaction ledger. Signings, waivers, releases, assignments, recalls, and injured-list moves are excluded.' }),
    query.isLoading ? jsxs('div', { className: 'space-y-3', children: [jsx(LoadingBlock, { className: 'h-24' }), jsx(LoadingBlock, { className: 'h-44' })] }) : null,
    query.isError ? jsx(DataError, { onRetry: () => query.refetch() }) : null,
    query.data?.failedYears ? jsx('p', { className: 'sport-trade-warning', children: `${query.data.failedYears} archive year${query.data.failedYears === 1 ? '' : 's'} could not be loaded; available years are still shown.` }) : null,
    items.length ? jsxs('div', { className: 'sport-trade-list', children: [
      ...visibleItems.map(item => jsx(GenericTradeCard, { item, league }, item.id)),
      visibleCount < items.length ? jsx(Button, { className: 'sport-trade-load-more', onClick: () => setVisibleCount(count => Math.min(count + 24, items.length)), variant: 'outline', children: `Load 24 more · showing ${visibleItems.length} of ${items.length}` }) : null
    ] }) : !query.isLoading && !query.isError ? jsx(EmptyMessage, { icon: GitFork, title: `No completed ${league.id === 'mls' ? 'transfers' : 'trades'} for ${team.name}`, detail: `No qualifying completed movement was found in the ${TRADE_RANGES.find(range => range.id === rangeId)?.label || 'selected'} range.` }) : null,
    graphOpen ? jsx(TransactionGraphDialog, { leagueId: league.id, onOpenChange: closeGraph, open: true, teamId: team.id }) : null
  ] })
}

function transferLabel(league) {
  return league.id === 'mls' ? 'Completed transfers' : 'Completed trades'
}

function GenericTeamTabs({ league, onSearch }) {
  const prefs = useSportPreferences()
  const favorite = prefs.favoriteTeams[league.id]
  const active = prefs.activeTeams[league.id]
  const visible = [...new Set([favorite, ...(prefs.followedTeams[league.id] || []), active])]
  return jsxs('div', {
    className: 'sport-team-tabs',
    children: [
      jsx('div', { className: 'sport-team-tabs-track', children: visible.map(id => {
        const team = genericTeam(league.id, id)
        if (!team) return null
        return jsxs('button', {
          className: cn('sport-team-tab', active === id && 'is-active'),
          onClick: () => setGenericTeam(league.id, id),
          type: 'button',
          children: [jsx(GenericTeamMark, { size: 'sm', team }), jsx('strong', { children: team.abbr }), favorite === id ? jsx(BookmarkFilled, { className: 'size-3 text-(--ui-accent)' }) : null]
        }, id)
      }) }),
      jsx(IconButton, { label: `Find another ${league.label} team`, onClick: onSearch, children: jsx(Plus, { className: 'size-3.5' }) })
    ]
  })
}

function GenericSettingsDialog({ initialLeagueId, open, onOpenChange }) {
  const prefs = useSportPreferences()
  const [leagueId, setLeagueId] = useState(initialLeagueId)
  const [search, setSearch] = useState('')
  const league = GENERIC_LEAGUES[leagueId] || GENERIC_LEAGUES[initialLeagueId]
  const query = search.trim().toLowerCase()
  const teams = GENERIC_TEAMS[league.id].filter(team => !query || `${team.name} ${team.abbr} ${team.location}`.toLowerCase().includes(query))
  const favorite = prefs.favoriteTeams[league.id]
  const followed = prefs.followedTeams[league.id] || []
  const resetLeague = () => {
    const defaults = DEFAULT_SPORT_PREFS
    setSportPrefs({
      activeTeams: { ...prefs.activeTeams, [league.id]: defaults.activeTeams[league.id] },
      favoriteTeams: { ...prefs.favoriteTeams, [league.id]: defaults.favoriteTeams[league.id] },
      followedTeams: { ...prefs.followedTeams, [league.id]: [] },
      sections: { ...prefs.sections, [league.id]: 'overview' },
      tradeRanges: { ...prefs.tradeRanges, [league.id]: '30d' },
      showPreseason: { ...prefs.showPreseason, [league.id]: false }
    })
  }
  return jsx(Dialog, {
    open,
    onOpenChange,
    children: jsx(DialogContent, {
      className: 'max-w-3xl p-0',
      children: jsxs('div', {
        className: 'sport-settings',
        children: [
          jsx(DialogHeader, { className: 'p-5 pb-2', children: jsxs('div', { children: [jsx(DialogTitle, { children: 'SportTracker settings' }), jsx(DialogDescription, { children: 'Choose a default and followed teams independently for every league.' })] }) }),
          jsx('div', { className: 'sport-settings-leagues', children: Object.values(GENERIC_LEAGUES).map(item => jsxs('button', { className: cn('sport-switch', item.id === league.id && 'is-active'), onClick: () => { setLeagueId(item.id); setSearch('') }, type: 'button', children: [jsx('span', { children: item.emoji }), jsx('strong', { children: item.label })] }, item.id)) }),
          jsx(ScrollArea, { className: 'max-h-[620px]', children: jsxs('div', { className: 'sport-settings-body', children: [
            jsxs('section', { children: [jsx('h3', { className: 'nhl-setting-title', children: `Default ${league.label} team` }), jsx('p', { className: 'nhl-muted', children: 'Your default is the home team for this league. You can still browse another team without changing it.' }), jsxs('div', { className: 'nhl-search-field mt-3', children: [jsx(Search, { className: 'size-3.5' }), jsx(Input, { onChange: event => setSearch(event.target.value), placeholder: `Find a ${league.label} team…`, value: search })] }), jsx('div', { className: 'sport-settings-team-grid', children: teams.map(team => jsxs('button', { className: cn('sport-settings-team', favorite === team.id && 'is-selected'), onClick: () => setGenericFavorite(league.id, team.id), type: 'button', children: [jsx(GenericTeamMark, { size: 'sm', team }), jsx('span', { children: team.abbr }), favorite === team.id ? jsx(Check, { className: 'size-3' }) : null] }, team.id)) })] }),
            jsxs('section', { children: [jsx('h3', { className: 'nhl-setting-title', children: 'Followed teams' }), jsx('p', { className: 'nhl-muted', children: 'Pin up to eight additional teams as quick tabs. Your default team is always pinned automatically.' }), jsx('div', { className: 'sport-settings-team-grid', children: GENERIC_TEAMS[league.id].map(team => jsxs('button', { className: cn('sport-settings-team', followed.includes(team.id) && 'is-selected', favorite === team.id && 'is-default'), disabled: favorite === team.id, onClick: () => toggleGenericFollow(league.id, team.id), type: 'button', children: [jsx(GenericTeamMark, { size: 'sm', team }), jsx('span', { children: team.abbr }), favorite === team.id ? jsx(BookmarkFilled, { className: 'size-3' }) : followed.includes(team.id) ? jsx(Check, { className: 'size-3' }) : null] }, team.id)) })] }),
            jsxs('section', { children: [jsx('h3', { className: 'nhl-setting-title', children: 'Display and schedule' }), jsx('div', { className: 'nhl-setting-list mt-3', children: [jsxs('label', { className: 'nhl-setting-toggle', children: [jsxs('span', { children: [jsx('strong', { children: 'Show preseason and exhibition games' }), jsx('small', { children: `Include ${league.label} events marked as preseason.` })] }), jsx(Switch, { checked: prefs.showPreseason[league.id], onCheckedChange: checked => setSportPrefs({ showPreseason: { ...prefs.showPreseason, [league.id]: checked } }) })] }), jsxs('label', { className: 'nhl-setting-toggle', children: [jsxs('span', { children: [jsx('strong', { children: 'Dense layout' }), jsx('small', { children: 'Use tighter spacing across non-NHL sports.' })] }), jsx(Switch, { checked: prefs.dense, onCheckedChange: dense => setSportPrefs({ dense }) })] })] })] }),
            jsxs('section', { className: 'sport-provider-note', children: [jsx('strong', { children: 'Data provider' }), jsx('p', { children: `${league.label} scores, schedules, standings, rosters, team news, and completed ${league.id === 'mls' ? 'transfers' : 'trades'} use publicly accessible ESPN web feeds. Sources can change without notice.` })] })
          ] }) }),
          jsxs('footer', { className: 'sport-settings-footer', children: [jsx(Button, { onClick: resetLeague, variant: 'ghost', children: `Reset ${league.label}` }), jsx(Button, { onClick: () => onOpenChange(false), children: 'Done' })] })
        ]
      })
    })
  })
}

function GenericPicker({ league, open, onOpenChange }) {
  const prefs = useSportPreferences()
  const [search, setSearch] = useState('')
  const query = search.trim().toLowerCase()
  const teams = GENERIC_TEAMS[league.id].filter(team => !query || `${team.name} ${team.abbr} ${team.location}`.toLowerCase().includes(query))
  const favorite = prefs.favoriteTeams[league.id]
  return jsx(Dialog, {
    open,
    onOpenChange,
    children: jsx(DialogContent, {
      className: 'max-w-xl p-0',
      children: jsxs('div', {
        className: 'sport-picker',
        children: [
          jsx(DialogHeader, { className: 'p-4 pb-2', children: jsxs('div', { children: [jsx(DialogTitle, { children: `Choose a ${league.label} team` }), jsx(DialogDescription, { children: 'Viewing a team does not change your favorite unless you choose Set favorite.' })] }) }),
          jsxs('div', { className: 'nhl-search-field mx-4', children: [jsx(Search, { className: 'size-4' }), jsx(Input, { autoFocus: true, onChange: event => setSearch(event.target.value), placeholder: 'Team name or abbreviation…', value: search })] }),
          jsx(ScrollArea, {
            className: 'h-[380px] px-2 pb-3',
            children: jsx('div', {
              className: 'sport-picker-list',
              children: teams.map(team => jsxs('button', {
                className: 'sport-picker-row',
                onClick: () => { setGenericTeam(league.id, team.id); onOpenChange(false) },
                type: 'button',
                children: [jsx(GenericTeamMark, { team }), jsxs('span', { children: [jsx('strong', { children: team.name }), jsx('small', { children: team.abbr })] }), favorite === team.id ? jsx(Badge, { variant: 'secondary', children: 'Favorite' }) : jsx(ArrowUpRight, { className: 'size-3.5' })]
              }, team.id))
            })
          })
        ]
      })
    })
  })
}

function GenericTicker({ league, scoreboard, activeTeam }) {
  const events = (scoreboard?.events || []).slice(0, 8)
  if (!events.length) return null
  return jsxs('section', {
    className: 'sport-ticker',
    children: [
      jsx('small', { className: 'sport-kicker', children: `${league.label} scoreboard` }),
      jsx('div', { className: 'sport-ticker-track', children: events.map(event => {
        const competitors = eventCompetitors(event)
        return jsxs('button', {
          className: cn('sport-score-tile', eventTeam(event, activeTeam) && 'is-active'),
          onClick: () => openExternal(eventLink(event)),
          type: 'button',
          children: [jsx('small', { children: event?.status?.badge || eventStatus(event) }), ...competitors.map(competitor => jsxs('span', { children: [competitor.team?.logo ? jsx('img', { alt: '', src: competitor.team.logo }) : null, jsx('strong', { children: competitor.team?.abbreviation || 'TBD' }), jsx('b', { children: competitor.score === '' || competitor.score == null ? '—' : competitor.score })] }, competitor.teamId || competitor.id || competitor.team?.id))]
        }, event.id)
      }) })
    ]
  })
}

function GenericHero({ league, team, schedule, standing }) {
  const prefs = useSportPreferences()
  const events = schedule?.events || []
  const next = events.find(event => eventState(event) === 'pre')
  const opponentData = next ? eventOpponent(next, team.id) : null
  const opponent = opponentData ? genericTeam(league.id, opponentData.team?.id) : null
  const record = standing ? `${statValue(standing, ['wins'], '0')}-${statValue(standing, ['losses'], '0')}${statValue(standing, ['ties'], '0') !== '0' && statValue(standing, ['ties'], '0') !== '—' ? `-${statValue(standing, ['ties'], '0')}` : ''}` : ''
  const isFavorite = prefs.favoriteTeams[league.id] === team.id
  return jsxs('section', {
    className: 'sport-hero',
    children: [
      jsx(GenericTeamMark, { size: 'lg', team }),
      jsxs('span', { className: 'sport-hero-copy', children: [jsx('small', { children: league.label }), jsx('h2', { children: team.name }), jsx('strong', { children: record || 'Season record pending' })] }),
      jsx(Button, { onClick: () => setGenericFavorite(league.id, team.id), size: 'sm', variant: isFavorite ? 'secondary' : 'outline', children: jsxs('span', { className: 'flex items-center gap-1.5', children: [isFavorite ? jsx(BookmarkFilled, { className: 'size-3.5' }) : jsx(Bookmark, { className: 'size-3.5' }), isFavorite ? 'Favorite' : 'Set favorite'] }) }),
      next ? jsxs('button', { className: 'sport-next', onClick: () => openExternal(eventLink(next)), type: 'button', children: [jsx('small', { children: 'Next game' }), jsx('strong', { children: opponent ? `${eventTeam(next, team.id)?.homeAway === 'away' ? '@' : 'vs'} ${opponent.abbr}` : 'TBD' }), jsx('span', { children: formatDate(next.date, { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' }) })] }) : null
    ]
  })
}

function GenericGameCard({ event, league, teamId }) {
  const own = eventTeam(event, teamId)
  const opponentData = eventOpponent(event, teamId)
  const opponent = genericTeam(league.id, opponentData?.providerTeamId || opponentData?.team?.id)
  const state = eventState(event)
  return jsxs('button', {
    className: cn('sport-game-card', event?.status?.active && 'is-live'),
    onClick: () => openExternal(eventLink(event)),
    type: 'button',
    children: [
      jsxs('span', { className: 'sport-game-date', children: [jsx('strong', { children: formatDate(event.date, { month: 'short', day: 'numeric' }) }), jsx(Badge, { variant: event?.status?.active ? 'secondary' : 'outline', children: event?.status?.badge || 'UPCOMING' })] }),
      jsx(GenericTeamMark, { team: opponent }),
      jsxs('span', { className: 'sport-game-copy', children: [jsx('strong', { children: opponent ? `${own?.homeAway === 'away' ? '@' : 'vs'} ${opponent.name}` : event.name }), jsx('small', { children: eventStatus(event) })] }),
      jsx('strong', { className: 'sport-game-score', children: state === 'pre' ? formatDate(event.date, { hour: 'numeric', minute: '2-digit' }) : `${own?.score === '' || own?.score == null ? '—' : own.score}–${opponentData?.score === '' || opponentData?.score == null ? '—' : opponentData.score}` })
    ]
  })
}

function GenericGames({ league, schedule, team }) {
  const events = schedule?.events || []
  const active = events.filter(event => event?.status?.active)
  const upcoming = events.filter(event => event.phase === 'scheduled').slice(0, 16)
  const completed = [...events.filter(event => event.phase === 'final')].reverse().slice(0, 16)
  return jsxs('div', { className: 'space-y-4', children: [
    active.length ? jsxs('section', { className: 'nhl-card', children: [jsx(SectionHeader, { icon: Zap, title: 'Live now' }), jsx('div', { className: 'sport-game-list', children: active.map(event => jsx(GenericGameCard, { event, league, teamId: team.id }, event.id)) })] }) : null,
    jsxs('section', { className: 'nhl-card', children: [jsx(SectionHeader, { icon: Clock, title: 'Upcoming games' }), upcoming.length ? jsx('div', { className: 'sport-game-list', children: upcoming.map(event => jsx(GenericGameCard, { event, league, teamId: team.id }, event.id)) }) : jsx(EmptyMessage, { icon: Clock, title: 'No upcoming games published' })] }),
    jsxs('section', { className: 'nhl-card', children: [jsx(SectionHeader, { icon: Activity, title: 'Recent results' }), completed.length ? jsx('div', { className: 'sport-game-list', children: completed.map(event => jsx(GenericGameCard, { event, league, teamId: team.id }, event.id)) }) : jsx(EmptyMessage, { icon: Activity, title: 'No completed games in this schedule' })] })
  ] })
}

function GenericNews({ news, team }) {
  const articles = news?.articles || []
  if (!articles.length) return jsx(EmptyMessage, { icon: FileText, title: `No current ${team.name} stories`, detail: 'The team-specific feed has no matching articles right now.' })
  return jsx('div', { className: 'sport-news-grid', children: articles.map(article => jsxs('article', {
    className: 'sport-story',
    children: [
      jsxs('div', { className: 'sport-story-actions', children: [
        jsx(IconButton, { label: 'Copy story link', onClick: () => copyLink(article.links?.web?.href, 'Story link'), children: jsx(Copy, { className: 'size-3.5' }) }),
        jsx(IconButton, { label: 'Open story', onClick: () => openExternal(article.links?.web?.href), children: jsx(ArrowUpRight, { className: 'size-3.5' }) })
      ] }),
      article.images?.[0]?.url ? jsx('img', { alt: '', loading: 'lazy', src: article.images[0].url }) : jsx('div', { className: 'sport-story-placeholder', children: jsx(FileText, { className: 'size-5' }) }),
      jsxs('div', { children: [jsxs('span', { className: 'sport-story-meta', children: [jsx(Badge, { variant: 'outline', children: 'ESPN' }), jsx('small', { children: article.published ? fromNow(article.published) : '' })] }), jsx('h3', { children: article.headline }), article.description ? jsx('p', { children: article.description }) : null, jsx(Button, { onClick: () => openExternal(article.links?.web?.href), size: 'sm', variant: 'ghost', children: 'Open story ↗' })] })
    ]
  }, article.id || article.headline)) })
}

function GenericStandings({ data, league, activeTeam }) {
  const groups = flattenStandingEntries(data)
  if (!groups.length) return jsx(EmptyMessage, { icon: BarChart3, title: 'Standings are not published yet', detail: `The ${league.label} season may be between stages or in preseason.` })
  return jsx('div', { className: 'space-y-4', children: groups.map(group => jsxs('section', { className: 'nhl-card overflow-hidden', children: [
    jsx(SectionHeader, { icon: BarChart3, title: group.name }),
    jsx('div', { className: 'sport-standings-wrap', children: jsxs('table', { className: 'sport-standings', children: [jsx('thead', { children: jsxs('tr', { children: [jsx('th', { children: 'Team' }), jsx('th', { children: 'W' }), jsx('th', { children: 'L' }), jsx('th', { children: league.id === 'mls' ? 'D' : league.id === 'nhl' ? 'OT' : 'PCT' }), jsx('th', { children: league.id === 'mls' ? 'PTS' : 'DIFF' })] }) }), jsx('tbody', { children: group.entries.map(entry => {
      const team = genericTeam(league.id, entry.team?.id) || { id: entry.team?.id, abbr: entry.team?.abbreviation, name: entry.team?.displayName, logo: entry.team?.logos?.[0]?.href }
      return jsxs('tr', { className: String(team.id) === String(activeTeam) ? 'is-active' : '', onClick: () => setGenericTeam(league.id, String(team.id)), children: [jsx('td', { children: jsxs('span', { children: [jsx(GenericTeamMark, { size: 'sm', team }), jsx('strong', { children: team.name })] }) }), jsx('td', { children: statValue(entry, ['wins'], '0') }), jsx('td', { children: statValue(entry, ['losses'], '0') }), jsx('td', { children: league.id === 'mls' ? statValue(entry, ['ties'], '0') : league.id === 'nhl' ? statValue(entry, ['overtimeLosses', 'OTLosses'], '0') : statValue(entry, ['winPercent', 'winPct'], '—') }), jsx('td', { children: league.id === 'mls' ? statValue(entry, ['points'], '0') : statValue(entry, ['pointDifferential', 'differential', 'runDifferential'], '—') })] }, team.id)
    }) })] }) })
  ] }, group.name)) })
}

function GenericRoster({ data, league, onSelectPlayer }) {
  const athletes = flattenAthletes(data)
  if (!athletes.length) return jsx(EmptyMessage, { icon: Users, title: 'Roster unavailable', detail: 'This league did not return a current roster for the selected team.' })
  return jsxs('div', { className: 'space-y-3', children: [
    jsx('p', { className: 'player-roster-hint', children: 'Select any player to open their biography, current snapshot, full season history, career totals, and complete sport-specific metric ledger inside SportTracker.' }),
    jsx('div', { className: 'sport-roster-grid', children: athletes.map(player => {
      const athleteId = player.id || String(player.uid || '').match(/~a:(\d+)/)?.[1]
      return jsxs('button', {
        'aria-label': `Open ${player.displayName || player.fullName} profile and statistics`,
        className: 'sport-player sport-player-button',
        disabled: !athleteId,
        onClick: () => onSelectPlayer({ kind: 'espn', id: athleteId, league, player }),
        type: 'button',
        children: [
          player.headshot?.href ? jsx('img', { alt: '', loading: 'lazy', src: player.headshot.href }) : jsx('div', { className: 'sport-player-placeholder', children: jsx(Users, { className: 'size-4' }) }),
          jsxs('span', { children: [jsx('strong', { children: player.displayName || player.fullName }), jsx('small', { children: `${player.position?.abbreviation || player.position?.displayName || 'Player'}${player.jersey ? ` · #${player.jersey}` : ''}` })] }),
          jsx(ChevronRight, { className: 'size-3.5 player-card-chevron' })
        ]
      }, athleteId || player.uid || player.displayName)
    }) })
  ] })
}

function GenericOverview({ league, team, schedule, news, standings }) {
  const standing = flattenStandingEntries(standings).flatMap(group => group.entries).find(entry => String(entry.team?.id) === team.id)
  const live = (schedule?.events || []).filter(event => event?.status?.active)
  const upcoming = (schedule?.events || []).filter(event => event.phase === 'scheduled').slice(0, 4)
  return jsxs('div', { className: 'space-y-4', children: [
    live.length ? jsxs('section', { className: 'nhl-card', children: [jsx(SectionHeader, { icon: Zap, title: `Live ${league.label}` }), jsx('div', { className: 'sport-game-list', children: live.map(event => jsx(GenericGameCard, { event, league, teamId: team.id }, event.id)) })] }) : null,
    jsxs('section', { className: 'nhl-card', children: [jsx(SectionHeader, { icon: Clock, title: 'Next up' }), upcoming.length ? jsx('div', { className: 'sport-game-list', children: upcoming.map(event => jsx(GenericGameCard, { event, league, teamId: team.id }, event.id)) }) : jsx(EmptyMessage, { icon: Clock, title: 'No upcoming games published' })] }),
    jsxs('section', { className: 'nhl-card', children: [jsx(SectionHeader, { icon: FileText, title: `${team.short} newsroom` }), jsx(GenericNews, { news: { articles: (news?.articles || []).slice(0, 6) }, team })] }),
    standing ? jsxs('section', { className: 'nhl-card sport-record-strip', children: [jsx('strong', { children: 'Season snapshot' }), jsx('span', { children: `${statValue(standing, ['wins'], '0')} wins` }), jsx('span', { children: `${statValue(standing, ['losses'], '0')} losses` }), jsx('span', { children: `${statValue(standing, ['streak'], '—')} streak` })] }) : null
  ] })
}

function GenericCompact({ league, team, schedule, news, onOpenPicker, onOpenSettings, onRefresh, isFetching, onOpenMySports, onOpenPlayerSearch }) {
  const prefs = useSportPreferences()
  const next = (schedule?.events || []).find(event => eventState(event) === 'pre')
  return jsxs('div', { className: cn('nhl-center nhl-pane sport-compact', prefs.dense && 'is-dense'), children: [
    jsx(PluginStyles, {}),
    jsxs('header', { className: 'nhl-pane-header', children: [jsxs('button', { className: 'nhl-brand', onClick: () => host.navigate(ROUTE), type: 'button', children: [jsx(Activity, { className: 'size-4 text-(--ui-accent)' }), jsx('strong', { children: 'SportTracker' })] }), jsx(IconButton, { label: 'SportTracker settings', onClick: onOpenSettings, children: jsx(Settings, { className: 'size-3.5' }) }), jsx(IconButton, { label: 'Refresh sports data', onClick: onRefresh, children: jsx(RefreshCw, { className: cn('size-3.5', isFetching && 'animate-spin') }) })] }),
    jsx(SportSwitcher, { compact: true, onOpenMySports, onOpenPlayerSearch }),
    jsx(GenericTeamTabs, { league, onSearch: onOpenPicker }),
    jsxs('button', { className: 'sport-compact-team', onClick: onOpenPicker, type: 'button', children: [jsx(GenericTeamMark, { size: 'lg', team }), jsxs('span', { children: [jsx('small', { children: league.label }), jsx('strong', { children: team.name }), jsx('em', { children: 'Change team' })] })] }),
    jsx(ScrollArea, { className: 'min-h-0 flex-1', children: jsxs('div', { className: 'nhl-pane-body', children: [next ? jsx(GenericGameCard, { event: next, league, teamId: team.id }) : null, jsx(GenericNews, { news: { articles: (news?.articles || []).slice(0, 3) }, team }), jsx(Button, { className: 'w-full', onClick: () => host.navigate(ROUTE), variant: 'outline', children: 'Open SportTracker ↗' })] }) })
  ] })
}

function GenericWorkspace({ compact = false }) {
  const prefs = useSportPreferences()
  const league = GENERIC_LEAGUES[prefs.activeSport]
  const teamId = prefs.activeTeams[league.id]
  const team = genericTeam(league.id, teamId) || GENERIC_TEAMS[league.id][0]
  const [pickerOpen, setPickerOpen] = useState(false)
  const [settingsOpen, setSettingsOpen] = useState(false)
  const [selectedPlayer, setSelectedPlayer] = useState(null)
  const [mySportsOpen, setMySportsOpen] = useState(false)
  const [playerSearchOpen, setPlayerSearchOpen] = useState(false)
  const section = prefs.sections[league.id] || 'overview'
  const tradeRange = prefs.tradeRanges[league.id] || '30d'
  const tradesQuery = useGenericTrades(league, team.id, tradeRange, section === 'trades')
  const scoreboardQuery = useGenericScoreboard(league)
  const scheduleQuery = useGenericSchedule(league, team.id)
  const newsQuery = useGenericNews(league, team.id)
  const rosterQuery = useGenericRoster(league, team.id)
  const season = scoreboardQuery.data?.season?.year || scoreboardQuery.data?.leagues?.[0]?.season?.year || new Date().getFullYear()
  const standingsQuery = useGenericStandings(league, season)
  const standing = flattenStandingEntries(standingsQuery.data).flatMap(group => group.entries).find(entry => String(entry.team?.id) === team.id)
  const reconciledEvents = reconcileEventsById(scheduleQuery.data?.events || [], scoreboardQuery.data?.events || [], team.id)
  const visibleEvents = reconciledEvents.filter(event => prefs.showPreseason[league.id] || Number(event.seasonType) !== 1)
  const scheduleData = scheduleQuery.data ? { ...scheduleQuery.data, events: visibleEvents, games: visibleEvents } : scheduleQuery.data
  const refresh = () => { haptic('tap'); queryClient.invalidateQueries({ queryKey: [ID] }); host.notify({ kind: 'info', message: `Refreshing ${league.label} feeds…` }) }
  const isFetching = [scoreboardQuery, scheduleQuery, newsQuery, standingsQuery, tradesQuery].some(query => query.isFetching)
  if (compact) return jsxs('div', { className: 'contents', children: [jsx(GenericCompact, { isFetching, league, news: newsQuery.data, onOpenPicker: () => setPickerOpen(true), onOpenSettings: () => setSettingsOpen(true), onRefresh: refresh, onOpenMySports: () => setMySportsOpen(true), onOpenPlayerSearch: () => setPlayerSearchOpen(true), schedule: scheduleData, team }), jsx(GenericPicker, { league, onOpenChange: setPickerOpen, open: pickerOpen }), settingsOpen ? jsx(GenericSettingsDialog, { initialLeagueId: league.id, onOpenChange: setSettingsOpen, open: true }) : null, jsx(MySportsDialog, { onOpenChange: setMySportsOpen, open: mySportsOpen }), jsx(PlayerSearchDialog, { onOpenChange: setPlayerSearchOpen, open: playerSearchOpen })] })
  let content = null
  if (section === 'trades') content = jsx(GenericTrades, { league, news: newsQuery.data, query: tradesQuery, rangeId: tradeRange, team })
  else if (section === 'overview' && scheduleQuery.isError && scoreboardQuery.isError) content = jsx(DataError, { onRetry: refresh })
  else if (['overview', 'games'].includes(section) && scheduleQuery.isLoading) content = jsxs('div', { className: 'space-y-3', children: [jsx(LoadingBlock, { className: 'h-28' }), jsx(LoadingBlock, { className: 'h-56' })] })
  else if (section === 'games' && scheduleQuery.isError) content = jsx(DataError, { onRetry: refresh })
  else if (section === 'overview') content = jsx(GenericOverview, { league, news: newsQuery.data, schedule: scheduleData, scoreboard: scoreboardQuery.data, standings: standingsQuery.data, team })
  else if (section === 'games') content = jsx(GenericGames, { league, schedule: scheduleData, team })
  else if (section === 'news' && newsQuery.isLoading) content = jsx(LoadingBlock, { className: 'h-56' })
  else if (section === 'news') content = newsQuery.isError ? jsx(DataError, { onRetry: refresh }) : jsx(GenericNews, { news: newsQuery.data, team })
  else if (section === 'standings' && standingsQuery.isLoading) content = jsx(LoadingBlock, { className: 'h-56' })
  else if (section === 'standings') content = standingsQuery.isError ? jsx(DataError, { onRetry: refresh }) : jsx(GenericStandings, { activeTeam: team.id, data: standingsQuery.data, league })
  else if (section === 'roster' && rosterQuery.isLoading) content = jsx(LoadingBlock, { className: 'h-56' })
  else if (section === 'roster') content = rosterQuery.isError ? jsx(DataError, { onRetry: refresh }) : jsx(GenericRoster, { data: rosterQuery.data, league, onSelectPlayer: setSelectedPlayer })
  const sections = [{ id: 'overview', label: 'Overview', icon: LayoutDashboard }, { id: 'games', label: 'Games', icon: Clock }, { id: 'news', label: 'News', icon: FileText }, { id: 'trades', label: league.id === 'mls' ? 'Transfers' : 'Trades', icon: GitFork }, { id: 'standings', label: 'Standings', icon: BarChart3 }, { id: 'roster', label: 'Roster', icon: Users }]
  return jsxs('div', { className: cn('nhl-center nhl-page sport-page', prefs.dense && 'is-dense'), children: [
    jsx(PluginStyles, {}),
    jsxs('header', { className: 'nhl-topbar', children: [jsxs('div', { className: 'nhl-title', children: [jsx('span', { className: 'nhl-brand-icon', children: jsx(Activity, { className: 'size-5' }) }), jsxs('span', { children: [jsx('strong', { children: 'SportTracker' }), jsx('small', { children: `Live ${league.label} intelligence` })] })] }), jsxs('div', { className: 'nhl-top-actions', children: [jsx(Button, { onClick: () => setGenericTeam(league.id, prefs.favoriteTeams[league.id]), size: 'sm', variant: 'ghost', children: 'Favorite' }), jsx(Button, { onClick: () => setPickerOpen(true), size: 'sm', variant: 'outline', children: jsxs('span', { className: 'flex items-center gap-1.5', children: [jsx(Search, { className: 'size-3.5' }), 'Find team'] }) }), jsx(IconButton, { label: 'SportTracker settings', onClick: () => setSettingsOpen(true), children: jsx(Settings, { className: 'size-3.5' }) }), jsx(IconButton, { label: `Refresh ${league.label}`, onClick: refresh, children: jsx(RefreshCw, { className: cn('size-3.5', isFetching && 'animate-spin') }) })] })] }),
    jsx(SportSwitcher, { onOpenMySports: () => setMySportsOpen(true), onOpenPlayerSearch: () => setPlayerSearchOpen(true) }),
    jsx(GenericTeamTabs, { league, onSearch: () => setPickerOpen(true) }),
    jsx(GenericTicker, { activeTeam: team.id, league, scoreboard: scoreboardQuery.data }),
    jsx(FollowedScoreboard, { league }),
    jsx(LeagueLeaders, { league }),
    jsx(GenericHero, { league, schedule: scheduleData, standing, team }),
    jsxs('div', { className: 'nhl-viewbar', children: [jsx(SegmentedControl, { className: 'nhl-segments', onChange: next => setGenericSection(league.id, next), options: sections, value: section }), jsx('span', { className: 'nhl-updated', children: scoreboardQuery.dataUpdatedAt ? `Updated ${fromNow(scoreboardQuery.dataUpdatedAt)}` : `Connecting to ${league.label}…` })] }),
    jsx(ScrollArea, { className: 'min-h-0 flex-1', children: jsx('main', { className: 'nhl-content', children: content }) }),
    jsx(GenericPicker, { league, onOpenChange: setPickerOpen, open: pickerOpen }),
    settingsOpen ? jsx(GenericSettingsDialog, { initialLeagueId: league.id, onOpenChange: setSettingsOpen, open: true }) : null,
    jsx(PlayerProfileDialog, { onOpenChange: next => { if (!next) setSelectedPlayer(null) }, open: Boolean(selectedPlayer), selection: selectedPlayer }),
    jsx(MySportsDialog, { onOpenChange: setMySportsOpen, open: mySportsOpen }),
    jsx(PlayerSearchDialog, { onOpenChange: setPlayerSearchOpen, open: playerSearchOpen })
  ] })
}

function followedTeamIdsFor(leagueId) {
  if (leagueId === 'nhl') {
    const prefs = currentNhlPreferences()
    return [prefs.defaultTeam, prefs.activeTeam, ...prefs.openTeams, ...prefs.secondaryTeams].filter(Boolean)
  }
  const prefs = currentSportPreferences()
  return [prefs.favoriteTeams[leagueId], prefs.activeTeams[leagueId], ...(prefs.followedTeams[leagueId] || [])].filter(Boolean)
}

function teamLabelFor(leagueId, id) {
  if (leagueId === 'nhl') return TEAM_BY_ABBR[id]?.name || id
  const team = genericTeam(leagueId, id) || GENERIC_TEAMS[leagueId]?.find(t => t.id === String(id))
  return team?.name || id
}

function useNotifyWhenLive(leagueId, scoreboardQuery) {
  const enabled = getNotifyLive(leagueId)
  const followed = useMemo(() => followedTeamIdsFor(leagueId), [leagueId])
  const prev = useRef(null)
  useEffect(() => {
    if (!enabled) { prev.current = null; return }
    const events = scoreboardQuery.data?.events || []
    const live = new Set()
    for (const event of events) {
      if (!event?.status?.active) continue
      for (const competitor of eventCompetitors(event)) {
        const ids = [competitor.abbrev, competitor.providerTeamId, String(competitor.teamId), String(competitor.team?.id), String(competitor.team?.abbreviation)].filter(Boolean)
        const match = ids.find(value => followed.includes(value))
        if (match) live.add(match)
      }
    }
    if (prev.current) {
      for (const id of live) {
        if (!prev.current.has(id)) host.notify({ kind: 'info', message: `${teamLabelFor(leagueId, id)} is live now` })
      }
    }
    prev.current = live
  }, [enabled, scoreboardQuery.dataUpdatedAt])
}

function MiniScoreCard({ event, league, teamId }) {
  const own = eventTeam(event, teamId)
  const opponentData = eventOpponent(event, teamId)
  const opponent = genericTeam(league.id, opponentData?.providerTeamId || opponentData?.team?.id)
  const state = eventState(event)
  const ownScore = Number(own?.score ?? NaN)
  const oppScore = Number(opponentData?.score ?? NaN)
  const decided = state === 'post' && !Number.isNaN(ownScore) && !Number.isNaN(oppScore)
  const ownWin = decided && ownScore > oppScore
  const oppWin = decided && oppScore > ownScore
  return jsxs('button', {
    className: cn('sport-score-card', event?.status?.active && 'is-live'),
    onClick: () => openExternal(eventLink(event)),
    type: 'button',
    children: [
      jsxs('div', { className: 'sport-score-card-meta', children: [jsx('small', { children: event?.status?.badge || eventStatus(event) }), jsx('small', { children: formatDate(event.date, { month: 'short', day: 'numeric' }) })] }),
      jsxs('div', { className: cn('sport-score-card-row', decided && (ownWin ? 'is-winner' : oppWin ? 'is-loser' : '')), children: [jsx(GenericTeamMark, { team: opponent }), jsx('strong', { children: opponent ? `${own?.homeAway === 'away' ? '@' : 'vs'} ${opponent.abbr}` : event.name }), jsx('span', { className: 'nhl-score', children: state === 'pre' ? formatDate(event.date, { hour: 'numeric', minute: '2-digit' }) : `${own?.score == null ? '—' : own.score}` })] }),
      jsxs('div', { className: cn('sport-score-card-row', decided && (oppWin ? 'is-winner' : ownWin ? 'is-loser' : '')), children: [jsx(GenericTeamMark, { team: genericTeam(league.id, teamId) }), jsx('strong', { children: 'Your team' }), jsx('span', { className: 'nhl-score', children: state === 'pre' ? '' : `${opponentData?.score == null ? '—' : opponentData.score}` })] })
    ]
  })
}

function FollowedScoreboard({ league }) {
  const query = useLeagueScoreboard(league.id)
  const prefs = league.id === 'nhl' ? useNhlPreferences() : useSportPreferences()
  const ids = league.id === 'nhl'
    ? [prefs.defaultTeam, ...prefs.openTeams, ...prefs.secondaryTeams].filter(Boolean)
    : [prefs.favoriteTeams[league.id], ...(prefs.followedTeams[league.id] || [])].filter(Boolean)
  useNotifyWhenLive(league.id, query)
  const games = (query.data?.events || []).filter(event => eventCompetitors(event).some(competitor => {
    const value = competitor.providerTeamId || String(competitor.teamId) || String(competitor.team?.id) || competitor.abbrev
    return ids.includes(value) || ids.includes(String(value))
  }))
  const sorted = [...games].sort((a, b) => (a.status?.active ? -1 : 1) - (b.status?.active ? -1 : 1))
  if (query.isLoading) return jsx(LoadingBlock, { className: 'h-16' })
  if (!sorted.length) return null
  return jsxs('section', {
    className: 'followed-strip',
    children: [
      jsxs('div', { className: 'followed-strip-head', children: [
        jsx('h4', { children: `Your ${league.label} scoreboard` }),
        jsxs('label', { className: 'followed-notify', title: 'Notify me when a followed team goes live', children: [
          jsx(Switch, { checked: getNotifyLive(league.id), onCheckedChange: checked => setNotifyLive(league.id, checked) }),
          jsx('span', { children: 'Notify when live' })
        ] }),
        jsx('small', { children: query.isFetching ? 'Refreshing…' : `Updated ${fromNow(query.dataUpdatedAt)}` })
      ] }),
      jsx('div', { className: 'followed-strip-grid', children: sorted.slice(0, 8).map(event => jsx(MiniScoreCard, { event, league, teamId: (league.id === 'nhl' ? prefs.defaultTeam : prefs.favoriteTeams[league.id]) }, event.id)) })
    ]
  })
}

function MySportsCard({ league, teamId, scoreboard }) {
  const team = league.id === 'nhl' ? { name: TEAM_BY_ABBR[teamId]?.name, abbr: teamId, logo: teamLogo(teamId) } : genericTeam(league.id, teamId)
  if (!team) return null
  const game = (scoreboard?.events || []).find(event => eventCompetitors(event).some(competitor => {
    const value = competitor.providerTeamId || String(competitor.teamId) || String(competitor.team?.id) || competitor.abbrev
    return String(value) === String(teamId)
  }))
  const live = game?.status?.active
  const state = game ? eventState(game) : 'none'
  const opponentData = game ? eventOpponent(game, teamId) : null
  const opponent = game ? genericTeam(league.id, opponentData?.providerTeamId || opponentData?.team?.id) || TEAM_BY_ABBR[opponentData?.abbrev] : null
  return jsxs('button', {
    className: cn('my-sports-card', live && 'is-live'),
    onClick: () => { if (league.id === 'nhl') setPrefs({ activeTeam: teamId }); else setGenericTeam(league.id, String(teamId)); haptic('tap'); host.navigate(ROUTE) },
    type: 'button',
    children: [
      jsxs('div', { className: 'my-sports-card-head', children: [league.id === 'nhl' ? jsx(TeamMark, { abbr: teamId, size: 'sm' }) : jsx(GenericTeamMark, { team, size: 'sm' }), jsxs('span', { children: [jsx('strong', { children: team.name }), jsx('span', { className: 'my-sports-league', children: [jsx('span', { children: league.emoji }), league.label] })] })] }),
      jsx('div', { className: 'my-sports-card-row', children: live
        ? [jsx('span', { children: `${eventTeam(game, teamId)?.homeAway === 'away' ? '@' : 'vs'} ${opponent?.abbr || 'TBD'}` }), jsx('b', { children: `${eventTeam(game, teamId)?.score ?? '—'}–${opponentData?.score ?? '—'}` })]
        : state === 'pre'
          ? [jsx('span', { children: 'Next game' }), jsx('b', { children: formatDate(game.date, { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' }) })]
          : [jsx('span', { children: 'No game right now' }), jsx('b', { children: '—' })] })
    ]
  })
}

function MySportsDialog({ open, onOpenChange }) {
  const scoreboardQueries = PREFERENCE_LEAGUE_IDS.map(id => useLeagueScoreboard(id))
  const nhlPrefs = useNhlPreferences()
  const sportPrefs = useSportPreferences()
  const cards = []
  cards.push({ league: LEAGUE_ADAPTERS.nhl, teamId: nhlPrefs.defaultTeam })
  for (const leagueId of ['nfl', 'nba', 'mlb', 'mls']) {
    const league = GENERIC_LEAGUES[leagueId]
    const teamId = sportPrefs.favoriteTeams[leagueId]
    if (teamId) cards.push({ league, teamId })
  }
  return jsx(Dialog, {
    open, onOpenChange,
    children: jsx(DialogContent, {
      className: 'max-w-3xl p-0',
      children: jsxs('div', {
        className: 'sport-settings',
        children: [
          jsx(DialogHeader, { className: 'p-5 pb-2', children: jsxs('div', { children: [jsx(DialogTitle, { children: 'My Sports' }), jsx(DialogDescription, { children: 'Every team you follow across leagues, with live scores and next games.' })] }) }),
          jsx(ScrollArea, { className: 'max-h-[640px]', children: cards.length
            ? jsx('div', { className: 'my-sports-grid', children: cards.map((card, index) => jsx(MySportsCard, { key: `${card.league.id}-${card.teamId}-${index}`, league: card.league, scoreboard: scoreboardQueries[index]?.data, teamId: card.teamId })) })
            : jsx('div', { className: 'my-sports-empty', children: [jsx(Users, { className: 'size-6 text-(--ui-text-quaternary)' }), jsx('strong', { children: 'No followed teams yet' }), jsx('span', { children: 'Open a league and set a favorite team to populate My Sports.' })] }) }),
          jsx(DialogFooter, { children: jsx(Button, { onClick: () => onOpenChange(false), variant: 'outline', children: 'Done' }) })
        ]
      })
    })
  })
}

function usePlayerSearch(query) {
  const nhlPrefs = useNhlPreferences()
  const sportPrefs = useSportPreferences()
  const teams = []
  teams.push({ leagueId: 'nhl', teamId: nhlPrefs.defaultTeam })
  for (const leagueId of ['nfl', 'nba', 'mlb', 'mls']) {
    const teamId = sportPrefs.favoriteTeams[leagueId] || sportPrefs.activeTeams[leagueId]
    if (teamId) teams.push({ leagueId, teamId })
  }
  const rosters = teams.map(({ leagueId, teamId }) => {
    const league = leagueId === 'nhl' ? NHL_ESPN_LEAGUE : GENERIC_LEAGUES[leagueId]
    return useGenericRoster(league, String(teamId))
  })
  const term = query.trim().toLowerCase()
  return useQuery({
    queryKey: [ID, 'player-search', term, ...teams.map(t => `${t.leagueId}:${t.teamId}`)],
    enabled: term.length >= 2 && rosters.every(roster => !roster.isLoading),
    queryFn: async () => {
      const results = []
      const seen = new Set()
      teams.forEach(({ leagueId, teamId }, index) => {
        const league = leagueId === 'nhl' ? NHL_ESPN_LEAGUE : GENERIC_LEAGUES[leagueId]
        const athletes = flattenAthletes(rosters[index].data)
        for (const athlete of athletes) {
          const name = athlete.displayName || athlete.fullName || ''
          if (!name.toLowerCase().includes(term)) continue
          const athleteId = String(athlete.id || '').match(/\d+/)?.[0] || String(athlete.uid || '').match(/~a:(\d+)/)?.[1] || ''
          if (!athleteId) continue
          const key = `${leagueId}:${athleteId}`
          if (seen.has(key)) continue
          seen.add(key)
          results.push({ id: athleteId, name, leagueId, league, position: athlete.position?.abbreviation || athlete.position?.displayName || '', team: athlete.team?.displayName || athlete.team?.abbreviation || (leagueId === 'nhl' ? TEAM_BY_ABBR[teamId]?.name : '') })
        }
      })
      return results.slice(0, 30)
    },
    staleTime: 5 * 60 * 1000,
    retry: 1
  })
}

function PlayerSearchDialog({ open, onOpenChange }) {
  const [query, setQuery] = useState('')
  const search = usePlayerSearch(query)
  const [selected, setSelected] = useState(null)
  return jsxs(Dialog, {
    open, onOpenChange,
    children: jsx(DialogContent, {
      className: 'max-w-xl',
      children: [
        jsxs(DialogHeader, { children: [jsx(DialogTitle, { children: 'Search players' }), jsx(DialogDescription, { children: 'Search the rosters of the teams you follow across NHL, NFL, NBA, MLB, and MLS, then open a player’s SportTracker profile.' })] }),
        jsxs('div', { className: 'nhl-source-form', children: [
          jsxs('label', { children: [jsx('span', { children: 'Player name' }), jsx(Input, { autoFocus: true, className: 'player-search-input', onChange: event => { setQuery(event.target.value); setSelected(null) }, onKeyDown: event => { if (event.key === 'Enter' && search.data?.length) setSelected(search.data[0]) }, placeholder: 'e.g. McDavid, Mahomes, LeBron', value: query })] }),
          search.isFetching ? jsx('p', { 'aria-live': 'polite', className: 'nhl-muted', children: 'Searching…' }) : null,
          search.data?.length ? jsx('div', { className: 'player-search-results', children: search.data.map(player => jsxs('button', {
            className: 'player-search-row',
            onClick: () => setSelected(player),
            type: 'button',
            children: [jsx('span', { children: [jsx('strong', { children: player.name }), jsx('small', { children: `${player.team ? `${player.team} · ` : ''}${player.position || ''}` })] }), jsx('span', { className: 'my-sports-league', children: [jsx('span', { children: GENERIC_LEAGUES[player.leagueId]?.emoji || '🏒' }), GENERIC_LEAGUES[player.leagueId]?.label || 'NHL'] })]
          }, player.id)) }) : query.trim().length >= 2 && !search.isFetching ? jsx(EmptyMessage, { icon: Users, title: 'No players found', detail: 'Try a different spelling or check the player is active in a supported league.' }) : null
        ] }),
        selected ? jsx(PlayerProfileDialog, { onOpenChange: next => { if (!next) setSelected(null) }, open: Boolean(selected), selection: { kind: selected.leagueId === 'nhl' ? 'nhl' : 'espn', id: selected.id, league: selected.leagueId === 'nhl' ? NHL_ESPN_LEAGUE : selected.league, player: {} } }) : null,
        jsx(DialogFooter, { children: jsx(Button, { onClick: () => onOpenChange(false), variant: 'outline', children: 'Close' }) })
      ]
    })
  })
}

function LeagueLeaders({ league }) {
  const query = useQuery({
    queryKey: [ID, league.id, 'leaders'],
    queryFn: async () => {
      const data = await fetchEspn(`https://site.api.espn.com/apis/site/v2/sports/${league.sport}/${league.league}/statistics/leaders`)
      const category = (data.children?.categories || []).find(item => /points|goals|passing/i.test(item.name)) || data.children?.categories?.[0]
      const entries = (category?.standings?.entries || []).slice(0, 5)
      return entries.map(entry => ({ id: entry.id || entry.athlete?.id, name: entry.athlete?.displayName || entry.athlete?.name || 'Unknown', team: entry.athlete?.team?.abbreviation || '', value: entry.stats?.[0]?.value ?? entry.displayValue ?? '' }))
    },
    staleTime: 30 * 60 * 1000,
    retry: 1
  })
  if (query.isLoading) return jsx(LoadingBlock, { className: 'h-20' })
  if (query.isError || !query.data?.length) return null
  return jsxs('section', { className: 'nhl-card', children: [
    jsx(SectionHeader, { icon: BarChart3, title: `${league.label} leaders` }),
    jsx('div', { className: 'leaderboard-list', children: query.data.map((entry, index) => jsxs('div', { className: 'leaderboard-row', children: [jsx('span', { className: 'leaderboard-rank', children: String(index + 1) }), jsxs('span', { children: [jsx('strong', { children: entry.name }), entry.team ? jsx('small', { children: ` · ${entry.team}` }) : null] }), jsx('span', { className: 'leaderboard-stat', children: String(entry.value) })] }, entry.id || index)) })
  ] })
}

function Workspace({ compact = false }) {
  const prefs = useSportPreferences()
  return prefs.activeSport === 'nhl' ? jsx(NhlWorkspace, { compact }) : jsx(GenericWorkspace, { compact })
}

function GenericSportStatusChip({ league, team }) {
  const scoreboardQuery = useLeagueScoreboard(league.id)
  const game = (scoreboardQuery.data?.events || []).find(event => eventTeam(event, team?.id) && event?.status?.active)
    || (scoreboardQuery.data?.events || []).find(event => eventTeam(event, team?.id))
  const detail = game?.status?.active ? `${team?.abbr || league.label} ${game.status.badge}` : `${league.label} · ${team?.abbr || ''}`
  return jsx(Tip, { label: game?.status?.accessible || `Open SportTracker · ${league.label}`, children: jsxs('button', { className: cn('nhl-status-chip', game?.status?.active && 'is-live'), onClick: () => { haptic('tap'); host.navigate(ROUTE) }, type: 'button', children: [jsx(Activity, { className: 'size-3' }), jsx('span', { children: detail })] }) })
}

function SportStatusChip() {
  const sportPrefs = useSportPreferences()
  if (sportPrefs.activeSport === 'nhl') return jsx(StatusChip, {})
  const league = GENERIC_LEAGUES[sportPrefs.activeSport]
  const team = genericTeam(league.id, sportPrefs.favoriteTeams[league.id])
  return jsx(GenericSportStatusChip, { league, team })
}

function PluginStyles() {
  return jsxs('style', { children: [CSS, CSS_EXTRA] })
}

export default {
  id: ID,
  name: 'SportTracker',
  version: '1.0.0',
  description: 'Multi-sport scores, schedules, teams, news, standings, rosters, and completed trade/transfer intelligence.',
  defaultEnabled: true,
  register(ctx) {
    pluginStorage = ctx.storage
    const storedTransactionGraphRaw = ctx.storage.get(TRANSACTION_GRAPH_STORAGE_KEY, null)
    const storedTransactionGraph = normalizeStoredTransactionGraph(storedTransactionGraphRaw)
    $transactionGraph.set(storedTransactionGraph)
    if (storedTransactionGraphRaw != null && JSON.stringify(storedTransactionGraphRaw) !== JSON.stringify(storedTransactionGraph)) ctx.storage.set(TRANSACTION_GRAPH_STORAGE_KEY, storedTransactionGraph)
    const storedPreferences = resolveStoredPreferencesV2(
      ctx.storage.get(PREFERENCES_STORAGE_KEY, null),
      ctx.storage.get('preferences', null),
      ctx.storage.get('sport-preferences', null)
    )
    $preferences.set(storedPreferences.preferences)
    if (storedPreferences.shouldPersist) ctx.storage.set(PREFERENCES_STORAGE_KEY, storedPreferences.preferences)

    ctx.registerMany([
      {
        id: 'workspace',
        area: ROUTES_AREA,
        data: { path: ROUTE },
        render: () => jsx(Workspace, {})
      },
      {
        id: 'nav',
        area: SIDEBAR_NAV_AREA,
        data: { path: ROUTE, label: 'SportTracker', codicon: 'pulse' }
      },
      {
        id: 'pane',
        area: PANES_AREA,
        title: 'SportTracker',
        data: { placement: 'right', width: '360px' },
        render: () => jsx(Workspace, { compact: true })
      },
      {
        id: 'status',
        area: STATUSBAR_AREAS.right,
        order: 118,
        render: () => jsx(SportStatusChip, {})
      },
      {
        id: 'open-command',
        area: PALETTE_AREA,
        data: {
          id: 'sport-tracker.open',
          label: 'SportTracker: Open Sports Workspace',
          keywords: ['sports', 'nhl', 'nfl', 'nba', 'mlb', 'mls', 'scores', 'games'],
          run: () => host.navigate(ROUTE)
        }
      },
      {
        id: 'refresh-command',
        area: PALETTE_AREA,
        data: {
          id: 'sport-tracker.refresh',
          label: 'SportTracker: Refresh Sports Data',
          keywords: ['sports', 'refresh', 'scores'],
          run: () => {
            queryClient.invalidateQueries({ queryKey: [ID] })
            host.notify({ kind: 'info', message: 'Refreshing SportTracker feeds…' })
          }
        }
      },
      {
        id: 'github-command',
        area: PALETTE_AREA,
        data: {
          id: 'sport-tracker.github',
          label: 'SportTracker: Open Project on GitHub',
          keywords: ['sports', 'github', 'install', 'update', 'source'],
          run: () => openExternal(REPO_URL)
        }
      },
      {
        id: 'refresh-keybind',
        area: KEYBINDS_AREA,
        data: {
          id: 'sport-tracker.refresh',
          label: 'Refresh SportTracker',
          category: 'SportTracker',
          defaults: ['mod+shift+h'],
          run: () => queryClient.invalidateQueries({ queryKey: [ID] })
        }
      }
    ])
  }
}