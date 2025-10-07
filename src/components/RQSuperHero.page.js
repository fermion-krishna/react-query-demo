import { useParams } from "react-router-dom";
import { useSuperHeroData } from "../hooks/useSuperHeroData";
import { useDeleteSuperHeroData, useUpdateSuperHeroData } from "../hooks/useSuperHeroesData";
import { useEffect, useState } from "react";

export const RQSuperHeroPage = () => {
    const { heroId } = useParams();
    const [name, setName] = useState('');
    const [alterEgo, setAlterEgo] = useState('');
    const [formVisible, setFormVisible] = useState(false);

    const { data, isLoading, isError, error } = useSuperHeroData(heroId);

    const { mutate: deleteSuperHero } = useDeleteSuperHeroData(heroId);

    const { mutate: updateSuperHero, isSuccess, status } = useUpdateSuperHeroData();

    const handleUpdateClick = () => {
        const hero = { id: heroId, name, alterEgo };
        updateSuperHero(hero);
    }

    const handleCancelClick = () => {
        setFormVisible(false);
        setName('');
        setAlterEgo('');
    }

    useEffect(() => {
        if (isSuccess && status === 'success') {
            setFormVisible(false);
            setName('');
            setAlterEgo('');
        }
    }, [isSuccess, status]);

    if (isLoading) {
        return <h2>Loading...</h2>
    }

    if (isError) {
        return <h2>{error.message}</h2>
    }

    return (
        <>
            {!formVisible ? (
                <div>
                    {data?.data.name} - {data?.data.alterEgo}
                </div>
            ) : (
                <div>
                    <input
                        type='text'
                        value={name || data?.data.name}
                        onChange={e => setName(e.target.value)}
                        placeholder='Name'
                    />
                    <input
                        type='text'
                        value={alterEgo || data?.data.alterEgo}
                        onChange={e => setAlterEgo(e.target.value)}
                        placeholder='Alter Ego'
                    />
                    <div>
                        <button onClick={handleUpdateClick}>Update</button>
                        <button onClick={handleCancelClick}>Cancel</button>
                    </div>
                </div>
            )}

            {formVisible ? null : (
                <div>
                    <button onClick={() => setFormVisible(true)}>Edit</button>
                    <button onClick={deleteSuperHero}>Delete</button>
                </div>
            )}
        </>
    )
}