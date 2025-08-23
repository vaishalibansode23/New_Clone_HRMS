import { IsString } from "class-validator";

export class TeamDto {
  @IsString()
  teamName?: string;

  // @IsString()
  // admin?: string;

  @IsString()
  teamLead?: string;

  @IsString()
  reportingManager?: string;

  @IsString({ each: true })
  members?: string[];
}
