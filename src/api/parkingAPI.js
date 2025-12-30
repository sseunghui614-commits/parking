import { useState } from 'react';
import supabase from './supabaseClient';

/**
 * 총 주차면수, 현재 주차수, 잔여석
 */
export const getParkingInfo = async ()=>{
    //테이블의 모든 정보를 가져옴.
    const {data,error} = await supabase
        .from('parking_spots')
        .select('*');
    if(error){
        console.error('테이블 정보 가져오기 에러 :',error);
    }
    console.log( data );
    return data;
}