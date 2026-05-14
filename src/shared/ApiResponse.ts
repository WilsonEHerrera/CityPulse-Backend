export class ApiResponse<T> {
  public success: boolean;
  public message: string;
  public data: T | null;

  private constructor(success: boolean, message: string, data: T | null) {
    this.success = success;
    this.message = message;
    this.data = data;
  }

  static ok<T>(data: T, message = "OK"): ApiResponse<T> {
    return new ApiResponse(true, message, data);
  }

  static fail(message: string): ApiResponse<null> {
    return new ApiResponse(false, message, null);
  }
}