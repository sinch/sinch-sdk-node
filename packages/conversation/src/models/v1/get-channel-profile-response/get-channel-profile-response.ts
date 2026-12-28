export interface GetChannelProfileResponse {

  /** The profile name. */
  profile_name?: string;
  /** The user's timezone as a GMT offset derived from the channel's timezone value in hours. For a zero offset, the value is `GMT`. */
  timezone?: string;
  /** The user's gender as set, returned in uppercase. It can be `MALE`, `FEMALE`, `OTHER` or a custom value. */
  gender?: string;
  /** The user's profile locale, expressed as a lowercase language code and an uppercase country code separated by an underscore. */
  locale?: string;
}
