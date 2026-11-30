import React from "react";
import { Composition } from "remotion";
import { AK47Video } from "./videos/ak-47/Video";
import CH from "./videos/ak-47/chapters.json";
const DUR = (CH as unknown as { duration: number }).duration;
export const Root: React.FC = () => (
  <Composition id="AK47" component={AK47Video} width={1080} height={1920}
    fps={30} durationInFrames={Math.ceil(DUR * 30)} />
);
