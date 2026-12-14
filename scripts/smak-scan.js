/**
 * @schema 2.11
 * @input color: color = #181335
 * @input digits: string = "473920615"
 */
const a=[],s='1010'+Array.from(pencil.input.digits,d=>['0001101','0011001','0010011','0111101','0100011','0110001','0101111','0111011','0110111','0001011'][+d]).join('0')+'0101';const u=pencil.width/s.length;for(let i=0;i<s.length;i++)if(s[i]=='1')a.push({type:'rectangle',name:'Bar '+i,x:i*u,y:0,width:u+.1,height:pencil.height,fill:pencil.input.color});return a;