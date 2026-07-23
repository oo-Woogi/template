const jsonUrl = 'https://sports.daum.net/prx/hermes/api/team/rank.json?leagueCode=kbo&seasonKey=2026&page=1&pageSize=100'

fetch(jsonUrl)
.then(respone => {
    return respone.json();
})
.then(data =>{
    console.log(data);
    console.log(data.members[0].name);
})
.catch(error => {
    console.error('JSON 파일을 가져오는 데 실패했습니다.', error)
})