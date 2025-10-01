
const arr=[1,2,3,4,5];//create an array
console.log(arr);
const double=arr.map((num)=>num*2);
console.log(double);
const filter=double.filter((num)=>{
  return(
    num>4
  )
  
})
console.log(filter);
const sum=filter.reduce((acc,cur)=>{
  return acc+cur;
},0);
console.log(sum);
const obj = [
  { name: "vaibhav", age: 22, gender: "Male" },
  { name: "akki", age: 22, gender: "Male" },
  { name: "vaibhu", age: 22, gender: "Male" }
];
console.log(obj[0].name); // Output: "vaibhav"
const names=obj.map((person)=>{
  return(
    person.name
  )
});
console.log(names);
const obje = [
  { name: "vaibhav", age: 22, gender: "Male" },
  { name: "akki", age: 22, gender: "Male" },
  { name: "vaibhu", age: 22, gender: "Male" }
];

const updatedObj = obj.map(item => ({
  ...item, // Spread the existing properties
  country: "India" // Add the new property
}));

console.log(updatedObj);
const avg=(arr)=>{
  let sum=0;
  for ( let i=0;i<arr.length;i++){
    sum+=arr[i];
  }
  return sum/arr.length;
}
console.log(avg(arr));
