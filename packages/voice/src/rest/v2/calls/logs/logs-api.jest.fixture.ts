import { CallLogsApi } from './logs-api';
import {
  CallLogListResponse,
  ListCallLogsRequestData,
} from '../../../../models/v2';

export class CallLogsApiFixture implements Partial<Readonly<CallLogsApi>> {

  /**
   * Fixture associated to function list
   */
  public list: jest.Mock<Promise<CallLogListResponse>, [ListCallLogsRequestData]> = jest.fn();
}
