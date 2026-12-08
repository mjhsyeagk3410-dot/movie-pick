import type {Movie} from "../types";
// Movie[] 타입의 영화 데이터 4편 구성
// 메인 영화 1편과 추천 영화 3편 준비
// 메인 영화의 출연진 3명 이상 작성
// 메인 영화의 리뷰 3개 이상 작성

export const movies:Movie[] = [
    // [1] 메인 영화 (출연진 3명, 리뷰 3개)
    {
        id: 1,
        title: "Last Heaven",
        releaseDate: null,
        runtime: 60,
        genres: ["Family"],
        status: "",
        ageRating: "",
        synopsis: 
        "",
        posterUrl: "",
        rating: ,
        director: "",
        cast: [
            {
                id:,
                name:"",
                characterName:"",
                profileUrl:"",
            },
            {
                id:,
                name:"",
                characterName:"",
                profileUrl:"",
            },
            {
                id:,
                name:"",
                characterName:"",
                profileUrl:"",
            },
            
        ],
        reviews: [
            {
                id:,
                movieId:,
                reviewer:{
                    id: "",
                    nickname: "",
                },
                rating:,
                content:,
                createdAt: "",
                likeCount:,
                isSpoiler:,
            }
            {
                id:,
                movieId:,
                reviewer:{
                    id: "",
                    nickname: "",
                },
                rating:,
                content:,
                createdAt: "",
                likeCount:,
                isSpoiler:,
            }
            {
                id:,
                movieId:,
                reviewer:{
                    id: "",
                    nickname: "",
                },
                rating:,
                content:,
                createdAt: "",
                likeCount:,
                isSpoiler:,
            }
        ]
    },
    // [2] 추천 영화 1
    {
        id:,
        title:"",
        releaseDate:"",
        runtime:,
        genres:["",""],
        statis"",
        ageRating: "",
        synopsis: "",
        posterUrl: "",
        rating: ,
        director: "",
        cast: [],
        reviews: [],
    },
    // [3] 추천 영화 2
    {
        id:,
        title:"",
        releaseDate:"",
        runtime:,
        genres:["",""],
        statis"",
        ageRating: "",
        synopsis: "",
        posterUrl: "",
        rating: ,
        director: "",
        cast: [],
        reviews: [],
    },
    // [4] 추천 영화 3
    {
        id:,
        title:"",
        releaseDate:"",
        runtime:,
        genres:["",""],
        statis"",
        ageRating: "",
        synopsis: "",
        posterUrl: "",
        rating: ,
        director: "",
        cast: [],
        reviews: [],
    },
]