import { Link } from "react-router-dom";
import { useAddSuperHeroData, useSuperHeroesData } from "../hooks/useSuperHeroesData"
import { useState } from "react";

export const RQSuperHeroesPage = () => {
  const [name, setName] = useState('');
  const [alterEgo, setAlterEgo] = useState('');

  const { data, isLoading, isError, error, refetch } = useSuperHeroesData();

  const { mutate } = useAddSuperHeroData();

  const handleAddHeroClick = () => {
    const hero = { name, alterEgo };
    mutate(hero);
  }

  if (isLoading) {
    return <h2>Loading...</h2>
  }

  if (isError) {
    return <h2>{error.message}</h2>
  }

  return (
    <>
      <h2>
        RQ Super Heros Page
      </h2>
      <div>
        <input
          type='text'
          value={name}
          onChange={e => setName(e.target.value)}
          placeholder='Name'
        />
         <input
            type='text'
            value={alterEgo}
            onChange={e => setAlterEgo(e.target.value)}
            placeholder='Alter Ego'
        />
        <button onClick={handleAddHeroClick}>Add Hero</button>
      </div>
      <button onClick={refetch}>Fetch Heroes</button>
      {data?.data.map(hero => (
        <div key={hero.id}>
          <Link to={`/rq-super-hero/${hero.id}`}>
            {hero.name}
          </Link>
        </div>
      ))}
      {/* {data?.map(hero => {
        return <div key={hero}>{hero}</div>
      })} */}
    </>
  )
}