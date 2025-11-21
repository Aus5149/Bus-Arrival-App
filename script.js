async function getBusArrival() {
  const inputBox = document.getElementById('busStopId');
  const busStopId = inputBox.value; //18141, 83139

  const link = 'https://sg-bus-arrivals.vercel.app/?id=' + busStopId;
  const response = await fetch(link);
  const data = await response.json();
  const buses = data.services;


  const resultTable = document.getElementById('arrivalInfo').tBodies[0]
  resultTable.innerHTML = ''
if (!buses){
  resultTable.innerHTML = 'There is no bus.'
}else{

 
  for (bus of buses) {
    let Arrival = bus.next_bus_mins
    if(Arrival === 0 ){
      Arrival = "Bus has Arrived."
    }else if(Arrival <= 0){
      Arrival = `Bus has left.`
      }else{
        Arrival = `${Arrival} Min(s).`
        }
      
    
    const row = document.createElement('tr')
    row.innerHTML = `
    <td>${bus.bus_no}</td>
    <td>${bus.operator}</td>
    <td>${Arrival}</td>
    `
    resultTable.append(row)
    
  }
  }
}
