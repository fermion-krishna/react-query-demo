import { keepPreviousData, useQuery } from "@tanstack/react-query";
import axios from "axios";
import { useState } from "react";

const fetchColors = (pageNumber) => {
    return axios.get(`http://localhost:4000/colors?_page=${pageNumber}&_per_page=2`);
    // response example
    // {
    //     "first": 1,
    //     "prev": 2,
    //     "next": 4,
    //     "last": 4,
    //     "pages": 4,
    //     "items": 8,
    //     "data": [
    //         {
    //         "id": "5",
    //         "label": "black"
    //         },
    //         {
    //         "id": "6",
    //         "label": "white"
    //         }
    //     ]
    // }
}

export const PaginatedQueriesPage = () => {
    const [pageNumber, setPageNumber] = useState(1);

    const { data, isLoading, isError, error, isFetching } = useQuery({
        queryKey: ['colors', pageNumber],
        queryFn: () => fetchColors(pageNumber),
        placeholderData: keepPreviousData,
    });

    if (isLoading) {
        return <h2>Loading...</h2>
    }

    if (isError) {
        return <h2>{error.message}</h2>
    }

    return (
        <>
            <div>
                {data?.data?.data?.map(color => (
                    <div key={color.id}>
                        <h2>
                            {color.id}. {color.label}
                        </h2>
                    </div>
                ))}
            </div> 
            <div>
                <button
                    onClick={() => setPageNumber(page => page - 1)}
                    disabled={pageNumber === data?.data?.first}
                >
                    Previous Page
                </button>
                <button
                    onClick={() => setPageNumber(page => page + 1)}
                    disabled={pageNumber === data?.data?.pages}
                >
                    Next Page
                </button>
            </div>
            { isFetching ? <h6>Loading...</h6> : null }
        </>
    )
}
