# Sinch Getting started: Respond to an Incoming SMS (Node.js)

This code is related to [Receive an SMS Message with Node.js SDK](https://developers.sinch.com/docs/sms/getting-started/node-sdk/handle-incoming/).

## Configuration

Rename the [.env.example](.env.example) file to `.env` and edit it to set the parameters that will be used to configure the Express server and the controller.

### Server port

- `PORT`: the port to be used to listen to incoming requests. Default is `3001` if not set.

### API credentials to send an SMS

- You need to fill the following variables with the values from your Sinch account:
    - `SINCH_PROJECT_ID`= Your Sinch Project ID
    - `SINCH_KEY_ID`= Your Sinch Access Key ID
    - `SINCH_KEY_SECRET`= Your Sinch Key Secret associated to your Sinch Access Key
    - `SINCH_SMS_REGION`= The SMS region of your Service plan (e.g. `us`, `eu`)
- Optional: to use a region other than US/EU, authenticate with your Service Plan instead (these take precedence when set):
    - `SINCH_SERVICE_PLAN_ID`= Your Service Plan ID
    - `SINCH_API_TOKEN`= Your Service Plan API token

## Usage — Starting the server

1. Install the dependencies by running the command `npm install`.
2. Edit the `.env` file with your own parameters (see the paragraph above for details).
3. Run the code with one of the following commands:
- `npm start`
- `node src/server.js`
