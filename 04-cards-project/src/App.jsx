import React from 'react'
import { Bookmark } from 'lucide-react'
import Card from './components/Card'
import User from './components/User'

const App = () => {

  // const arr = [10,20,30,40];
  // const alpha = [
  //   {
  //     user: 'Niks',
  //     age: 30
  //   },
  //   {
  //      user: 'pecks',
  //     age: 40
  //   },
  //    {
  //      user: 'Hens',
  //     age: 50
  //   }
    
  // ]
  // const obj = {
  //    user: 'john ',
  //     age: 30
  // }
  // console.log(obj);

  // alpha.forEach(function(elem){
  //    console.log(elem.user);
  // })

  // arr.forEach(function(al){
  //     console.log(al);
  // })
  const jobOpenings = [
  {
     "brandLogo": "https://www.google.com/s2/favicons?domain=google.com&sz=128",
    "name": "Google",
    "company": "Google LLC",
    "datePosted": "2 days ago",
    "post": "Backend Developer",
    "tag1": "Full Time",
    "tag2": "Mid Level",
    "pay": "$55 - $75/hour",
    "location": "Bangalore, India"
  },
  {
   "brandLogo": "https://www.google.com/s2/favicons?domain=amazon.com&sz=128",
    "name": "Amazon",
    "company": "Amazon Development Centre",
    "datePosted": "5 days ago",
    "post": "Software Development Engineer",
    "tag1": "Full Time",
    "tag2": "Junior Level",
    "pay": "$45 - $65/hour",
    "location": "Hyderabad, India"
  },
  {
    "brandLogo": "https://www.google.com/s2/favicons?domain=microsoft.com&sz=128",
    "name": "Microsoft",
    "company": "Microsoft Corporation",
    "datePosted": "1 week ago",
    "post": "Golang Backend Engineer",
    "tag1": "Full Time",
    "tag2": "Mid Level",
    "pay": "$50 - $80/hour",
    "location": "Bangalore, India"
  },
  {
    "brandLogo": "https://www.google.com/s2/favicons?domain=meta.com&sz=128",
    "name": "Meta",
    "company": "Meta Platforms",
    "datePosted": "3 days ago",
    "post": "Backend Software Engineer",
    "tag1": "Full Time",
    "tag2": "Senior Level",
    "pay": "$70 - $100/hour",
    "location": "Remote, India"
  },
  {
   "brandLogo": "https://www.google.com/s2/favicons?domain=apple.com&sz=128",
    "name": "Apple",
    "company": "Apple Inc.",
    "datePosted": "10 days ago",
    "post": "Software Engineer",
    "tag1": "Full Time",
    "tag2": "Mid Level",
    "pay": "$55 - $85/hour",
    "location": "Hyderabad, India"
  },
  {
   "brandLogo": "https://www.google.com/s2/favicons?domain=netflix.com&sz=128",
    "name": "Netflix",
    "company": "Netflix Inc.",
    "datePosted": "4 days ago",
    "post": "Backend API Developer",
    "tag1": "Full Time",
    "tag2": "Senior Level",
    "pay": "$75 - $110/hour",
    "location": "Remote, India"
  },
  {
    "brandLogo": "https://www.google.com/s2/favicons?domain=nvidia.com&sz=128",
    "name": "NVIDIA",
    "company": "NVIDIA Corporation",
    "datePosted": "6 days ago",
    "post": "Go Backend Developer",
    "tag1": "Full Time",
    "tag2": "Mid Level",
    "pay": "$60 - $90/hour",
    "location": "Pune, India"
  },
  {
    "brandLogo": "https://www.google.com/s2/favicons?domain=adobe.com&sz=128",
    "name": "Adobe",
    "company": "Adobe Systems",
    "datePosted": "2 weeks ago",
    "post": "Software Engineer - Backend",
    "tag1": "Full Time",
    "tag2": "Junior Level",
    "pay": "$40 - $60/hour",
    "location": "Noida, India"
  },
  {
    "brandLogo": "https://www.google.com/s2/favicons?domain=oracle.com&sz=128",
    "name": "Oracle",
    "company": "Oracle Corporation",
    "datePosted": "8 days ago",
    "post": "Cloud Backend Engineer",
    "tag1": "Full Time",
    "tag2": "Mid Level",
    "pay": "$50 - $75/hour",
    "location": "Bangalore, India"
  },
  {
    "brandLogo": "https://www.google.com/s2/favicons?domain=ibm.com&sz=128",
    "name": "IBM",
    "company": "IBM Corporation",
    "datePosted": "12 days ago",
    "post": "Golang Software Developer",
    "tag1": "Full Time",
    "tag2": "Junior Level",
    "pay": "$35 - $55/hour",
    "location": "Mumbai, India"
  }
];

console.log(jobOpenings)


  
  return (
    <div className='parent'>
      {/* here is according to the array object */}
      {/* <User name={arr[0]} />
      <User name='Niks' />
      <User name='Jhenss' /> */}
      {/* {arr.map(function(){
        return 'hello'
      }

      )} */}
      {/* {arr.map(function(elem){
        return  <h1>{elem/2}</h1>
      }
     
      )} */} 
       {jobOpenings.map(function(elem,idx){
        console.log(idx);
        // return <h1>{elem.company}</h1>
        return <div key={idx}>
        < Card  cmpny= {elem.name} post= {elem.post} tag1 = {elem.tag1} tag2 = {elem.tag2} pay = {elem.pay} 
        location = {elem.location} datePosted = {elem.datePosted} brandLogo= {elem.brandLogo}/>

        </div>
       }
       
      )}
     
    </div>
  )
}

export default App
