# Career Portal

React (Vite) frontend + Express/MongoDB backend.

## Quick start
    bash ~/Desktop/Career-portal--main/start.sh
Stop:
    lsof -ti :5173 -ti :1008 | xargs kill -9

## URLs
- Frontend: http://localhost:5173
- Backend:  http://localhost:1008
- Health:   http://localhost:1008/api/health

## Known issues
- FraudPage: previously required props that App.jsx did not pass. Now self-contained.
- SkillRecommendationPage: 401 without auth header.
- RecruiterDashboard: all endpoints verified working (applicants, remove, employer, user).
- SkillRecommendationPage: needs auth header (backend requires auth middleware).

## macOS/zsh pitfalls
1. Do not paste multi-line scripts into zsh - use files.
2. setsid does not exist on macOS.
3. pkill -f vite does not kill Vite (process is node).
4. nohup cmd & needs < /dev/null.
5. Ctrl-C after npm run dev kills Vite.
