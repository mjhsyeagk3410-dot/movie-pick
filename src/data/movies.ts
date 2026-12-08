import type { Movie } from "../types";
// Movie[] 타입의 영화 데이터 4편 구성
// 메인 영화 1편과 추천 영화 3편 준비
// 메인 영화의 출연진 3명 이상 작성
// 메인 영화의 리뷰 3개 이상 작성

export const movies: Movie[] = [
  // [1] 메인 영화 (출연진 3명, 리뷰 3개)
  {
    id: 1,
    title: "Last Heaven",
    releaseDate: null,
    runtime: 60,
    genres: ["Family"],
    status: "Upcoming",
    ageRating: "All ages",
    synopsis:
      "세상에는 천국을 보고 왔다며 교회에서 간증하는 사람들이 많다. 근데 또 다 다르다. 진짜 천국을 보고 온게 맞을까? 교회 밥 먹으며 이단관리소장으로 이단들 때려잡는 나는 이 같은 식구인 교회 사람들도 이단사이비같은 소리를 할때마다 낯설다. 사람이 무슨 천국을 보고 온단말인가? 모세도 기구만 봤고 예수님은 진짜 봤고 지금도 그곳에 계시고, 요한계시록에 나오는 이 요한만 영계를 봤다고 하는데 뭔 너도 나도 다 천국을 봤다며 간증하고 있다. 성경을 믿을라면 좀 제대로 믿던가 엉터리 신앙인들이 전통이라 하는 기독교세계에도 허다한데 무슨 이단사이비를 잡는단 말인가? 이것은 이렇게 생각했었던 내가 천국을 보게된 이야기다. ",
    posterUrl: "",
    rating: 10,
    director: "seojaehong",
    cast: [
      {
        id: 1,
        name: "sjh",
        characterName: "이단사냥꾼",
        profileUrl: "",
      },
      {
        id: 2,
        name: "sjhs",
        characterName: "목사",
        profileUrl: "",
      },
      {
        id: 3,
        name: "sjhsj",
        characterName: "전도사",
        profileUrl: "",
      },
    ],
    reviews: [
      {
        id: 1,
        movieId: 1,
        reviewer: {
          id: 1,
          nickname: "antichrist",
        },
        rating: 0,
        content: "이상해. 이딴게 영화냐",
        createdAt: "2026-12-08",
        likeCount: 100,
        isSpoiler: false,
      },
      {
        id: 2,
        movieId: 1,
        reviewer: {
          id: "2",
          nickname: "angel",
        },
        rating: 10,
        content: "상당히 인상적이였습니다. ",
        createdAt: "2026-12-25",
        likeCount: 100,
        isSpoiler: false,
      },
      {
        id: 3,
        movieId: 1,
        reviewer: {
          id: "3",
          nickname: "people",
        },
        rating: 5,
        content: "뭐 신선하네요",
        createdAt: "2026-12-08",
        likeCount: 50,
        isSpoiler: false,
      },
    ],
  },
  // [2] 추천 영화 1
  {
    id: 2,
    title: "이세계 인싸",
    releaseDate: null,
    runtime: 60,
    genres: ["SF"],
    status: "Upcoming",
    ageRating: "All ages",
    synopsis:
      "나는 모태 아싸다. 사람과 말 섞어본적도 없고 기본적으로 사람들은 다 나를 미워한다고 생각한다. 나는 딱히 사람을 미워한적도 없고 언제든 열려있는 마음인데 어제도 오늘도 나는 혼자다. 오늘도 애니속에선 트럭에 치여 이세계에 가는 이야기가 나온다. 근데 여기에 나오는 주인공마다 다 이세계에서는 인기만점이다. 그러면 혹시 나도..? 그렇게 나는 오늘 트럭에 치여 죽었다. 눈 한번 감고 뜨니 여신님이 눈앞에 있었.. 왠 괴물이 있냐? 하긴 애니속이니까 이런 존재도 모에화가 된거겠구나 하하. 그 안내자는 애니속에서 나온것처럼 나에게 새로운 세계를 인도해줬다. 이제 나도 인기만점 이세계 세상을 맞이하게 되는것인가..!?",
    posterUrl: "",
    rating: 10,
    director: "seojaehong",
    cast: [],
    reviews: [],
  },
  // [3] 추천 영화 2
  {
    id: 3,
    title: "사랑이 죽은 세계에서 살아남는법",
    releaseDate: null,
    runtime: 60,
    genres: ["Family"],
    status: "Upcoming",
    ageRating: "All ages",
    synopsis:
      "세상은 왜 이렇게 타인에게 야박할까? 내가 뭐 잘못하지도 않았는데 타인은 지옥이다라는 말과 같이 여겨진다. 서로서로 정주고 사랑도 주던 세계가 끝나고 사랑이 죽은 이 세계에서 살아남는 나의 이야기다. 근데 정말 나는 정도 나누고 사랑도 하고싶다고. ",
    posterUrl: "",
    rating: 10,
    director: "seojaehong",
    cast: [],
    reviews: [],
  },
  // [4] 추천 영화 3
  {
    id: 4,
    title: "끝난세계에서 피어나",
    releaseDate: null,
    runtime: 120,
    genres: ["Family", "SF"],
    status: "Upcoming",
    ageRating: "All ages",
    synopsis:
      "세상의 마지막과 끝날을 누가 과연 얼마나 상상해봤을까? 어떻게 끝날지도 모르고 그 세상이 어떤 징후에 있을런지도 아무도 모른다. 그 세계가 찾아왔다면 당신은 어쩔텐가? 그 세계를 우리는 맞이했다 세계가 다 초상집이고 끝날 날만을 임종을 기다리는 말기환자처럼 다들 살아가고있었다 그런 세상이라도 새 생명은 태어난다 이 생명에게 우리는 뭘 할 수 있을까? 어쩌면 몇일, 빠르면 몇시간, 더 빠르면 몇분일수도있는 이 시간안에 이 새 생명에게 우리가 할 수 있는건 뭘까?",
    posterUrl: "",
    rating: 10,
    director: "seojaehong",
    cast: [],
    reviews: [],
  },
];
