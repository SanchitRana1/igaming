# Betski - User Frontend

Welcome to our User Frontend, where gaming meets convenience and security. Explore a vast array of casino games with ease, thanks to intuitive filters. Our KYC integration ensures swift and secure identity verification. Stay informed with real-time updates on bet transactions and manage your profile effortlessly. Plus, experience the excitement of real-time wallet updates.

## Table of Contents

- [Installation](#installation)
- [Folder Structure](#folder-structure)
- [Contributing](#contributing)
- [License](#license)

## Installation

- Node JS version used is 20.10.0.

### How to Run Application in Development and Production Mode (Locally)

1. First, copy the `.env.sample` file to `.env` and fill in all the environment variables.
2. Run `npm install` to install all the dependencies.
3. After installing, please run `npm run dev` to start the server in watch mode.

### How to Run Application in Development Mode (Locally) with Docker

1. First, copy the `.env.sample` file to `.env` and fill in all the environment variables for development.
2. In the entrypoint folder (assuming you've already cloned the entrypoint repo), in the `docker-compose.yml` file, set the `target` value to `builder` for the `user-frontend` service.
3. If you haven't run `make set-up` command in entrypoint, please run it. This command will set up the environment for the services to run.
4. If you have already run `make set-up` before, you can run `make dirty-up`.
5. The server will start on port 8005 (port mapping is done in `docker-compose.yml` file).

### How to Run Application in Production Mode (Locally) with Docker

1. First, copy the `.env.sample` file to `.env` and fill in all the environment variables for production.
2. In the entrypoint folder (assuming you've already cloned the entrypoint repo), in the `docker-compose.yml` file, set the `target` value to `production` for the `user-frontend` service.
3. If you haven't run `make set-up` command in entrypoint, please run it. This will set up the environment for the services to run.
4. If you have already run `make set-up` before, then you can run `make dirty-up`.
5. The nginx server will start on port 8005 (port mapping is done in `docker-compose.yml` file).

#### Note

- Whenever you make changes in the `.env` file, you'll need to run `make up` in entrypoint to get updated environment variables in the application.

### Other NPM Scripts and Make Commands

- `npm run build`: Create the production build.
- `npm run lint`: Display the lint errors and warnings.
- `npm run lint:fix`: Fix the lint errors.
- `npm run preview`: View the production build locally.
- `npm run format`: Format the code according to the rules of Prettier and ESLint.

### Environment Variable Management

**Developers adding new environment variables should ensure that they add them to the sample file and update this README with the context for what the variable is, and other considerations!**

Example environment variables for local development are stored in this repository in `.env.sample`. Developers adding new environment variables should ensure that they add them there. They should also update this document.

### PORT

**Description**: The port exposed for this app.

**Environment considerations**:

- Local: None. You should not have to change this for running locally with the `entrypoint` project or in deployed environments.
- Deployed: None.

**Sensitive?**:

- Local: No.
- Deployed: No.

**Expiration?**: N/A

**Point of Contact**: Betski development team

**Rotation Plan**: N/A

### APP SETTINGS

**Description**: The ReactJS run configuration for this project, standard for working with ReactJS.

**Environment considerations**:

- Local: `development`
- Deployed: `production`

**Sensitive?**:

- Local: No.
- Deployed: No.

**Expiration?**: N/A

**Point of Contact**: Betski development team

**Rotation Plan**: N/A

### BACKEND URLs

**Description**: This is the backend API and socket URL to the deployed user backend application for the environment.

**Environment considerations**:

- Local: This is for the `entrypoint` project, so it uses HTTP (not HTTPS) and a specific port.
- Deployed: This will be an `https://` endpoint (without a port specified).

**Sensitive?**:

- Local: No.
- Deployed: No.

**Expiration?**: N/A

**Point of Contact**: Betski Backend and DevOps team

**Rotation Plan**: N/A, this would only happen if the environment changes.

### CHECK IN (KYC)

**Description**: KYC (Know Your Customer) is a feature that allows users to upload personally identifiable information (PII) to our third-party provider, GetID, a requirement for our app.

**Environment considerations**:

- Local: This requires valid Check In credentials to be set for proper access.
- Deployed: This requires valid Check In credentials to be set for proper access.

**Sensitive?**:

- Local: Yes.
- Deployed: Yes.

**Expiration?**: N/A

**Point of Contact**: Betski and Check In development team

**Rotation Plan**: N/A

## Folder Structure

The project structure is organized as follows:

frontend\
|\
├── public | # Public assets and index.html\
├── src | # Source files\
├ ├── components | # React components\
├ ├── config | # App configs\
├ ├── 118n | # Translation files\
├ ├── redux-saga | # redux and saga files\
├ ├── routes | # app routes\
├ ├── store | # Global store\
├ ├── App.jsx | # Main React component\
├ └── main.jsx | # Entry point\
|\
├── .gitignore | # Git ignore file\
├── package.json | # npm package configuration\
├── README.md | # Project README file (you are here)\
└── vite.config.js | # Vite configuration file

## Contributing

Contributions are welcome! If you have any suggestions, improvements, or feature requests, please open an issue or submit a pull request.

## License

This project is licensed.
