import { useEffect, useState } from "react"
import { getParkingInfo } from "../api/parkingAPI";


const ParkingInfo = () => {
    const [parkingData, setParkingData] = useState([]);
    useEffect(()=>{
        const fetchData = async ()=>{
            const data = await getParkingInfo();
        if( data ){
            setParkingData(data);
        }
        }
        fetchData();
    },[]);
    //총 주차대수
    const total = parkingData.length;
    //이미 주차되어있는 거 조건에 의한 따로 배열 : filter
    const spots = parkingData.filter(item=>item.car_num).length;
    const empty = total - spots;
    return (
        <div>
            <p>총 주차면수 : {total}</p>
            <p>현재 주차 : {spots}</p>
            <p>잔여석 : {empty}</p>
        </div>
    )
}

export default ParkingInfo

