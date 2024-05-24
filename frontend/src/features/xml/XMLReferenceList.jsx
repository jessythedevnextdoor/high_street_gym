import { useEffect, useState } from "react";
import { getReferenceData } from "../../api/classes.js"; 
import { useAuthentication } from "../authentication.jsx";

export default function XMLReferenceList() {
  const [trainers, setTrainers] = useState([]);
  const [locations, setLocations] = useState([]);
  const [activities, setActivities] = useState([]);
  const [user, login, logout] = useAuthentication();
  

  useEffect(() => {
    async function fetchData() {
      const response = await getReferenceData(user.authentication_key);
      if (response && response.XMLList) {
        // Maps to prevent duplicates and store both FK and name
        const trainerMap = new Map();
        const locationMap = new Map();
        const activityMap = new Map();
        

        response.XMLList.forEach(item => {
          trainerMap.set(item.user_id, `${item.user_firstname} ${item.user_lastname}`)
          locationMap.set(item.location_id, item.location_name)
          activityMap.set(item.activity_id, item.activity_name)
        });

        // Convert maps to arrays of objects for rendering
        setTrainers(Array.from(trainerMap, ([id, name]) => ({ id, name })));
        setLocations(Array.from(locationMap, ([id, name]) => ({ id, name })));
        setActivities(Array.from(activityMap, ([id, name]) => ({ id, name })));
      }
    }

    fetchData();
  }, []);

  return (
    <section className="overflow-y-auto h-96 mb-20 pb-10">
    <h2 className="text-center p-4 text-slate-800 font-bold text-2xl">Class Foreign Key References</h2>
      <table className="table w-80 sm:w-96 max-w-xs mx-auto text-sm table-pin-rows bg-slate-800">
        <thead>
          <tr><th className="text-xl">Trainers</th></tr>
        </thead>
        <tbody>
          {trainers.map((trainer, index) => (
            <tr key={index}><td className="stat-desc text-white text-lg"><strong>FK: </strong> {trainer.id} <strong>Name: </strong> {trainer.name}</td></tr>
          ))}
        </tbody>
        <thead>
          <tr><th className="text-xl">Locations</th></tr>
        </thead>
        <tbody>
          {locations.map((location, index) => (
            <tr key={index}><td className="stat-desc text-white text-lg"><strong>FK: </strong> {location.id} <strong>Name: </strong> {location.name}</td></tr>
          ))}
        </tbody>
        <thead>
          <tr><th className="text-xl">Activities</th></tr>
        </thead>
        <tbody>
          {activities.map((activity, index) => (
            <tr key={index}><td className="stat-desc text-white text-lg"> <strong>FK: </strong>{activity.id} <strong>Name: </strong> {activity.name}</td></tr>
          ))}
        </tbody>
        <thead>
          <tr><th className="text-xl">Levels</th></tr>
        </thead>
        <tbody>
            <tr><td className="stat-desc text-white text-lg">Beginner</td></tr>
            <tr><td className="stat-desc text-white text-lg">Intermediate</td></tr>
            <tr><td className="stat-desc text-white text-lg">Advanced</td></tr>
        </tbody>
      </table>
    </section>
  );
  
}






